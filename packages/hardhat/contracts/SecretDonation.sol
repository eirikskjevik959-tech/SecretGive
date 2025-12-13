// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, externalEuint32} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/**
 * @title SecretDonation
 * @notice Privacy-preserving donation contract powered by FHEVM
 * @dev Allows users to submit encrypted donation amounts that remain private on-chain
 */
contract SecretDonation is ZamaEthereumConfig {
    // Event emitted when a donation is submitted
    event DonationSubmitted(address indexed donor, uint256 timestamp);

    // Mapping from donor address to their encrypted donation amount
    mapping(address => euint32) public encryptedDonations;
    
    // Track if user has donated
    mapping(address => bool) public hasDonated;
    
    // Track donation timestamp
    mapping(address => uint256) public donationTimestamp;
    
    // Total number of donors
    uint256 public totalDonors;
    
    /**
     * @notice Submit an encrypted donation amount
     * @param encryptedAmount The encrypted donation amount (euint32)
     * @param proof Zero-knowledge proof for the encrypted input
     */
    function submitDonation(
        externalEuint32 encryptedAmount,
        bytes calldata proof
    ) external {
        // Convert external encrypted input to internal encrypted type
        euint32 amount = FHE.fromExternal(encryptedAmount, proof);
        
        // Store the encrypted donation
        encryptedDonations[msg.sender] = amount;
        
        // Update donation status
        if (!hasDonated[msg.sender]) {
            hasDonated[msg.sender] = true;
            totalDonors++;
        }
        donationTimestamp[msg.sender] = block.timestamp;
        
        // Critical: Grant permissions for both contract and user
        FHE.allowThis(amount);              // Contract can access the handle
        FHE.allow(amount, msg.sender);      // User can decrypt their donation
        
        emit DonationSubmitted(msg.sender, block.timestamp);
    }
    
    /**
     * @notice Get your encrypted donation amount
     * @return bytes32 The encrypted donation handle
     */
    function getMyDonation() external view returns (bytes32) {
        require(hasDonated[msg.sender], "You have not donated yet");
        return FHE.toBytes32(encryptedDonations[msg.sender]);
    }
    
    /**
     * @notice Get donation timestamp
     * @return uint256 The timestamp when donation was submitted
     */
    function getMyDonationTimestamp() external view returns (uint256) {
        require(hasDonated[msg.sender], "You have not donated yet");
        return donationTimestamp[msg.sender];
    }
    
    /**
     * @notice Check if an address has donated
     * @param donor The address to check
     * @return bool True if the address has donated
     */
    function hasUserDonated(address donor) external view returns (bool) {
        return hasDonated[donor];
    }
}


