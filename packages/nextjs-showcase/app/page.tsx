'use client';

import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-4xl">🎁</span>
              </div>
            </div>
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-transparent bg-clip-text">
              SecretGive
            </h1>
            <p className="text-2xl text-gray-700 dark:text-gray-300 mb-8 font-light">
              Empowering Anonymous Generosity Through Privacy-Preserving Donations
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
              Built with Fully Homomorphic Encryption (FHE), SecretGive enables truly private donations 
              where your contribution amounts remain encrypted on the blockchain—visible only to you.
            </p>
            <Link 
              href="/donate"
              className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Start Donating Privately
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">True Privacy</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Your donation amounts are encrypted with FHE technology. Not even blockchain explorers 
                can see how much you've contributed—only you can decrypt and verify your donations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Decentralized</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                No intermediaries or trusted third parties. Your encrypted donations are stored 
                directly on the Ethereum blockchain, ensuring transparency and immutability.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Provable Commitment</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Your encrypted donation is a cryptographic commitment on-chain. You can prove 
                you donated anytime by decrypting your contribution—no one else can.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-2xl mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Enter Amount</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Input your desired donation amount. Your wallet will encrypt it using FHE technology.
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Submit On-Chain</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your encrypted donation is submitted to the Ethereum blockchain, remaining completely private.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Decrypt & Verify</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Only you can decrypt and view your donation amount anytime—proof of your generosity.
                </p>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Why Privacy Matters in Giving
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  🤝 Social Pressure Protection
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Donate based on your means without judgment. Whether it's $10 or $10,000, 
                  your contribution remains private, encouraging genuine giving.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  🎭 Anonymous Philanthropy
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Support causes you believe in without revealing your identity or financial capacity. 
                  Perfect for sensitive or controversial causes.
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  💼 Corporate Matching
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Companies can verify employee donations without knowing exact amounts, 
                  enabling fair matching programs while respecting privacy.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  🔐 Financial Privacy
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Protect your financial information from data brokers and malicious actors. 
                  Your generosity shouldn't become a security risk.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl font-bold mb-6">Ready to Give Privately?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join the future of anonymous giving with cryptographic privacy guarantees.
            </p>
            <Link 
              href="/donate"
              className="inline-block px-10 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Make Your First Private Donation
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center text-gray-600 dark:text-gray-400">
            <p className="mb-2">Powered by Fully Homomorphic Encryption (FHEVM v0.9)</p>
            <p className="text-sm">Built on Ethereum Sepolia Testnet</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';
