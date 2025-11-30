'use client';

import { useState, useEffect, useRef } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ethers, BrowserProvider } from 'ethers';
import Link from 'next/link';

// Contract configuration
const CONTRACT_ADDRESS = '0xB4e16D8387D3d0De9e88720184992f107926eD96';
const CONTRACT_ABI = [
  "function submitDonation(bytes32 encryptedAmount, bytes proof) external",
  "function getMyDonation() external view returns (bytes32)",
  "function hasDonated(address) external view returns (bool)",
  "function totalDonors() external view returns (uint256)"
];

// FHEVM configuration
const FHEVM_CONFIG = {
  chainId: 11155111,
  aclContractAddress: '0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D',
  kmsContractAddress: '0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A',
  inputVerifierContractAddress: '0xBBC1fFCdc7C316aAAd72E807D9b0272BE8F84DA0',
  verifyingContractAddressDecryption: '0x5D8BD78e2ea6bbE41f26dFe9fdaEAa349e077478',
  verifyingContractAddressInputVerification: '0x483b9dE06E4E4C7D35CCf5837A1668487406D955',
  gatewayChainId: 10901,
  relayerUrl: 'https://relayer.testnet.zama.org',
};

export default function DonatePage() {
  const { isConnected, address } = useAccount();
  const { data: walletClient } = useWalletClient();
  
  const [fhevmInstance, setFhevmInstance] = useState<any>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  
  const [donationAmount, setDonationAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [canDecrypt, setCanDecrypt] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptedAmount, setDecryptedAmount] = useState<number | null>(null);
  const [decryptError, setDecryptError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  
  const [totalDonors, setTotalDonors] = useState<number | null>(null);
  
  const isInitializingRef = useRef(false);

  // Initialize FHEVM instance
  useEffect(() => {
    if (!isConnected || !address || !walletClient || fhevmInstance || isInitializingRef.current) {
      return;
    }

    const initFhevm = async () => {
      isInitializingRef.current = true;
      setIsInitializing(true);
      setInitError(null);

      try {
        if (!(window as any).relayerSDK) {
          throw new Error('Relayer SDK not loaded');
        }

        // Initialize SDK
        await (window as any).relayerSDK.initSDK();

        // Create FHEVM instance
        const instance = await (window as any).relayerSDK.createInstance({
          ...FHEVM_CONFIG,
          network: walletClient as any,
        });

        setFhevmInstance(instance);
        console.log('✅ FHEVM initialized successfully');
        
        // Load total donors
        await loadTotalDonors();
      } catch (e: any) {
        setInitError(e.message);
        console.error('❌ FHEVM init failed:', e);
        isInitializingRef.current = false;
      } finally {
        setIsInitializing(false);
      }
    };

    initFhevm();
  }, [isConnected, address, walletClient, fhevmInstance]);

  // Load total donors count
  const loadTotalDonors = async () => {
    if (!walletClient) return;
    
    try {
      const provider = new BrowserProvider(walletClient as any);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const count = await contract.totalDonors();
      setTotalDonors(Number(count));
    } catch (e) {
      console.error('Failed to load total donors:', e);
    }
  };

  // Submit encrypted donation
  const handleSubmitDonation = async () => {
    if (!fhevmInstance || !walletClient || !address) return;
    
    const amount = parseInt(donationAmount);
    if (isNaN(amount) || amount <= 0) {
      setSubmitError('Please enter a valid donation amount');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    setCanDecrypt(false);
    setDecryptedAmount(null);

    try {
      // 1. Encrypt the donation amount
      const input = fhevmInstance.createEncryptedInput(CONTRACT_ADDRESS, address);
      input.add32(amount);
      const encryptedInput = await input.encrypt();

      // 2. Submit to contract
      const provider = new BrowserProvider(walletClient as any);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const tx = await contract.submitDonation(
        encryptedInput.handles[0],
        encryptedInput.inputProof
      );
      
      console.log('📤 Transaction submitted:', tx.hash);
      await tx.wait();
      console.log('✅ Transaction confirmed');

      setSubmitSuccess(true);
      
      // Start countdown for permission sync
      setCountdown(10);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setCanDecrypt(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      // Reload total donors
      await loadTotalDonors();
    } catch (e: any) {
      setSubmitError(e.message || 'Failed to submit donation');
      console.error('❌ Submit error:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Decrypt donation amount
  const handleDecryptDonation = async () => {
    if (!fhevmInstance || !walletClient || !address) return;

    setIsDecrypting(true);
    setDecryptError(null);

    try {
      // Get contract with signer
      const provider = new BrowserProvider(walletClient as any);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // Get encrypted handle
      const encryptedHandle = await contract.getMyDonation();
      console.log('🔐 Encrypted handle:', encryptedHandle);

      // Generate keypair
      const keypair = fhevmInstance.generateKeypair();

      // Prepare decrypt parameters
      const handleContractPairs = [
        { handle: encryptedHandle, contractAddress: CONTRACT_ADDRESS }
      ];
      const startTimeStamp = Math.floor(Date.now() / 1000).toString();
      const durationDays = "10";
      const contractAddresses = [CONTRACT_ADDRESS];

      // Create EIP-712 signature
      const eip712 = fhevmInstance.createEIP712(
        keypair.publicKey,
        contractAddresses,
        startTimeStamp,
        durationDays
      );

      const typesWithoutDomain = { ...eip712.types };
      delete typesWithoutDomain.EIP712Domain;

      console.log('✍️ Requesting signature...');
      const signature = await signer.signTypedData(
        eip712.domain,
        typesWithoutDomain,
        eip712.message
      );
      console.log('✅ Signature received');

      // Decrypt
      console.log('🔓 Calling userDecrypt... (this may take 30-60 seconds)');
      const decryptedResults = await fhevmInstance.userDecrypt(
        handleContractPairs,
        keypair.privateKey,
        keypair.publicKey,
        signature.replace("0x", ""),
        contractAddresses,
        address,
        startTimeStamp,
        durationDays
      );

      const decryptedValue = decryptedResults[encryptedHandle];
      console.log('✅ Decrypted amount:', decryptedValue);
      setDecryptedAmount(decryptedValue);
    } catch (e: any) {
      setDecryptError(e.message || 'Failed to decrypt donation');
      console.error('❌ Decrypt error:', e);
    } finally {
      setIsDecrypting(false);
    }
  };

  // Not connected
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-6">
            <span className="text-4xl">🎁</span>
          </div>
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Please connect your wallet to start donating privately
          </p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  // Initializing FHEVM
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-900 dark:text-white">Initializing FHEVM...</p>
        </div>
      </div>
    );
  }

  // Init error
  if (initError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center text-red-500">
          <p className="font-bold text-xl mb-2">❌ Initialization Error</p>
          <p className="text-sm">{initError}</p>
        </div>
      </div>
    );
  }

  // Main donation interface
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎁</span>
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">SecretGive</span>
          </Link>
          <ConnectButton />
        </div>

        {/* Stats */}
        {totalDonors !== null && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl text-center">
              <p className="text-4xl font-bold text-purple-600 mb-2">{totalDonors}</p>
              <p className="text-gray-600 dark:text-gray-400">Total Anonymous Donors</p>
            </div>
          </div>
        )}

        {/* Main Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              Make a Private Donation
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Your donation amount will be encrypted and stored on-chain
            </p>

            {/* Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Donation Amount (Example Value)
              </label>
              <input
                type="number"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                placeholder="Enter amount (e.g., 100)"
                disabled={isSubmitting || submitSuccess}
                className="w-full px-6 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-xl font-semibold focus:border-purple-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
              />
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                💡 Note: This is a demo. Enter any number to simulate an encrypted donation.
              </p>
            </div>

            {/* Submit Button */}
            {!submitSuccess && (
              <button
                onClick={handleSubmitDonation}
                disabled={isSubmitting || !donationAmount}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Submitting...
                  </span>
                ) : (
                  '🔒 Encrypt & Submit Donation'
                )}
              </button>
            )}

            {/* Errors */}
            {submitError && (
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                <p className="text-red-700 dark:text-red-400">❌ {submitError}</p>
              </div>
            )}

            {/* Success */}
            {submitSuccess && (
              <div className="mt-6 space-y-4">
                <div className="p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl">
                  <p className="text-green-700 dark:text-green-400 font-semibold text-lg mb-2">
                    ✅ Donation Submitted Successfully!
                  </p>
                  <p className="text-green-600 dark:text-green-500 text-sm">
                    Your encrypted donation has been stored on the blockchain.
                  </p>
                </div>

                {/* Countdown */}
                {countdown > 0 && (
                  <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl">
                    <p className="text-yellow-700 dark:text-yellow-400 font-semibold mb-2">
                      ⏳ Syncing Permissions...
                    </p>
                    <p className="text-yellow-600 dark:text-yellow-500 text-sm">
                      Please wait {countdown} seconds before decrypting
                    </p>
                  </div>
                )}

                {/* Decrypt Button */}
                {canDecrypt && decryptedAmount === null && (
                  <button
                    onClick={handleDecryptDonation}
                    disabled={isDecrypting}
                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50"
                  >
                    {isDecrypting ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Decrypting... (30-60s)
                      </span>
                    ) : (
                      '🔓 Decrypt & View My Donation'
                    )}
                  </button>
                )}

                {/* Decrypt Error */}
                {decryptError && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                    <p className="text-red-700 dark:text-red-400">❌ {decryptError}</p>
                  </div>
                )}

                {/* Decrypted Result */}
                {decryptedAmount !== null && (
                  <div className="p-8 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-2 border-purple-200 dark:border-purple-700 rounded-xl text-center">
                    <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">
                      YOUR PRIVATE DONATION
                    </p>
                    <p className="text-5xl font-bold text-purple-700 dark:text-purple-300 mb-2">
                      {decryptedAmount}
                    </p>
                    <p className="text-sm text-purple-600 dark:text-purple-400">
                      ✨ Only you can see this amount
                    </p>
                  </div>
                )}

                {/* New Donation Button */}
                {decryptedAmount !== null && (
                  <button
                    onClick={() => {
                      setDonationAmount('');
                      setSubmitSuccess(false);
                      setCanDecrypt(false);
                      setDecryptedAmount(null);
                      setCountdown(0);
                    }}
                    className="w-full py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    Make Another Donation
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
            <p className="text-sm text-blue-900 dark:text-blue-300 mb-2 font-semibold">
              🔐 Privacy Guarantee
            </p>
            <p className="text-sm text-blue-800 dark:text-blue-400 leading-relaxed">
              Your donation amount is encrypted using Fully Homomorphic Encryption (FHE) before being submitted to the blockchain. 
              The encrypted data remains on-chain, but only you possess the cryptographic keys to decrypt and view your contribution. 
              Not even blockchain explorers can reveal your donation amount.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';

