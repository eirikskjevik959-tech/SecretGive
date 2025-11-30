# SecretGive 🎁🔒

> **Empowering Anonymous Generosity Through Privacy-Preserving Donations**

SecretGive is a revolutionary donation platform powered by Fully Homomorphic Encryption (FHE), enabling truly private charitable contributions where donation amounts remain completely encrypted on the blockchain—visible only to the donor.

Built with **FHEVM v0.9** on Ethereum Sepolia Testnet.

---

## 🌟 Core Features

### 🔐 True Privacy
- **End-to-End Encryption**: Donation amounts are encrypted using FHE technology before submission
- **On-Chain Confidentiality**: Encrypted data is stored on the blockchain, unreadable by anyone except the donor
- **User-Controlled Decryption**: Only the donor possesses the cryptographic keys to decrypt and verify their contributions

### 🎯 Decentralized & Trustless
- **No Intermediaries**: Smart contracts handle all operations without trusted third parties
- **Blockchain Transparency**: All transactions are recorded on Ethereum, ensuring immutability
- **Censorship Resistant**: No central authority can block or manipulate donations

### ✨ Provable Commitments
- **Cryptographic Proof**: Each donation creates a verifiable commitment on-chain
- **Self-Verification**: Donors can decrypt and prove their contribution at any time
- **Privacy-Preserving Accountability**: Verify your generosity without exposing your financial details

---

## 🎭 Why Privacy Matters in Giving

### Social Pressure Protection
Donate based on your means without judgment. Whether it's $10 or $10,000, your contribution remains private, encouraging genuine giving without social comparison or pressure to give beyond your capacity.

### Anonymous Philanthropy
Support sensitive or controversial causes without revealing your identity or financial capacity. Perfect for whistleblower support, political movements, or personal causes where anonymity is critical.

### Financial Security
Protect your financial information from data brokers, malicious actors, and unwanted solicitation. Your generosity shouldn't become a security risk or expose you to targeted advertising and scams.

### Corporate Matching Programs
Enable fair employee donation matching where companies can verify contributions occurred without knowing exact amounts, respecting employee financial privacy while incentivizing charitable giving.

---

## 🏗️ Technical Architecture

### Smart Contract Layer (Solidity)
- **Contract**: `SecretDonation.sol` (Deployed on Sepolia: `0xB4e16D8387D3d0De9e88720184992f107926eD96`)
- **Framework**: Hardhat with FHEVM plugin
- **Configuration**: `ZamaEthereumConfig` for Sepolia testnet
- **Core Functions**:
  - `submitDonation(bytes32 encryptedAmount, bytes proof)`: Submit encrypted donation
  - `getMyDonation()`: Retrieve encrypted donation handle
  - `totalDonors()`: Public counter of unique donors

### Frontend Layer (Next.js 15)
- **Framework**: Next.js 15 with React 19
- **Styling**: Tailwind CSS for modern, responsive UI
- **Wallet Integration**: RainbowKit + Wagmi for seamless Web3 connection
- **FHE SDK**: Zama Relayer SDK 0.3.0-5 (CDN-loaded)
- **Key Features**:
  - Beautiful landing page with value proposition
  - Interactive donation interface with real-time feedback
  - User-friendly decrypt workflow with countdown timers

### Encryption Flow
1. **Client-Side Encryption**: User inputs donation amount → FHEVM SDK encrypts using `euint32`
2. **Zero-Knowledge Proof**: SDK generates cryptographic proof of valid encryption
3. **On-Chain Storage**: Encrypted data + proof submitted to smart contract
4. **Permission Management**: Dual authorization (`FHE.allowThis` + `FHE.allow`)
5. **User Decryption**: Only the donor can decrypt using EIP-712 signed key pairs

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- MetaMask or compatible Web3 wallet
- Sepolia ETH for gas fees ([Get testnet ETH](https://sepoliafaucet.com/))

### Installation

```bash
# Clone repository
git clone <repository-url>
cd SecretGive

# Install dependencies
pnpm install

# Configure environment (optional - defaults provided)
cd packages/hardhat
cp .env.example .env
# Edit .env if needed
```

### Run Development Server

```bash
# Start Next.js frontend
cd packages/nextjs-showcase
pnpm dev

# Open browser at http://localhost:3000
```

### Deploy Contract (Optional)

```bash
# Compile contracts
cd packages/hardhat
pnpm compile

# Deploy to Sepolia
pnpm deploy:sepolia
```

---

## 🔄 How It Works

### Step 1: Connect Wallet
Users connect their Ethereum wallet (MetaMask, WalletConnect, Coinbase Wallet) to the DApp. FHEVM instance initializes using the connected wallet provider.

### Step 2: Enter Donation Amount
User inputs desired donation amount (e.g., 100). This is a demonstration value—no actual funds are transferred in this testnet deployment.

### Step 3: Encrypt & Submit
- Frontend creates encrypted input using `fhevmInstance.createEncryptedInput()`
- Amount is encrypted as `euint32` with zero-knowledge proof
- Transaction is submitted to `SecretDonation` smart contract on Sepolia
- Encrypted data is stored in `mapping(address => euint32) public encryptedDonations`

### Step 4: Wait for Permission Sync
After transaction confirmation, the DApp enforces a 10-second countdown to allow permission data to sync with Zama's relayer infrastructure.

### Step 5: Decrypt & Verify
- User clicks "Decrypt & View My Donation"
- Generates temporary EIP-712 keypair for decryption
- Signs authorization message with wallet
- Calls `fhevmInstance.userDecrypt()` to retrieve plaintext value
- **Result**: Only the donor can see their contribution amount

---

## 💼 Business Model & Use Cases

### Charitable Organizations
- **Privacy-First Fundraising**: Accept donations without exposing donor financial capacity
- **Matching Campaign Verification**: Prove donation goals met without revealing individual amounts
- **Anonymous Patron Programs**: Enable high-value donors to contribute privately

### Crowdfunding Platforms
- **Confidential Backing**: Startups can raise funds without revealing investor commitment levels
- **Fair Launch Mechanics**: Prevent whale-watching and front-running in token sales
- **Private Pre-Sales**: Early supporters contribute without public exposure

### Political & Activist Campaigns
- **Whistleblower Support**: Protect contributors to sensitive causes
- **Opposition Fundraising**: Enable safe donations in restrictive jurisdictions
- **Grassroots Movements**: Build financial support without donor intimidation

### Corporate Social Responsibility
- **Employee Giving Programs**: Match employee donations while preserving privacy
- **Anonymous Feedback Incentives**: Reward participation without tracking individuals
- **Confidential Grants**: Award funding without public disclosure requirements

---

## 🔒 Privacy & Security Guarantees

### What's Private
✅ **Donation Amount**: Fully encrypted on-chain, unreadable without donor's private keys  
✅ **Financial Capacity**: No correlation analysis possible—all amounts look identical on-chain  
✅ **Contribution History**: Multiple donations remain independently encrypted  

### What's Public
📊 **Transaction Occurrence**: That a donation happened (but not the amount)  
👤 **Donor Address**: Ethereum address is publicly linked to donation events  
📈 **Total Donor Count**: Aggregate statistics visible (total unique donors)  

### Security Properties
- **Computational Security**: Based on hardness of lattice problems (LWE)
- **Post-Quantum Resistant**: FHE remains secure against quantum computer attacks
- **Auditability**: Smart contract code is open-source and verifiable
- **Key Management**: User controls all decryption keys—no trusted key escrow

---

## 🛣️ Roadmap

### ✅ Phase 1: MVP (Current)
- [x] FHEVM v0.9 smart contract integration
- [x] Basic donation submission and decryption
- [x] Beautiful landing page and donation interface
- [x] Sepolia testnet deployment

### 🚧 Phase 2: Enhanced Features (Q1 2025)
- [ ] Multiple campaign support (create custom donation events)
- [ ] Aggregate donation statistics (total encrypted amounts using FHE operations)
- [ ] Time-locked donations (reveal amounts after deadline)
- [ ] Donation history dashboard

### 🔮 Phase 3: Mainnet & Partnerships (Q2 2025)
- [ ] Ethereum mainnet deployment
- [ ] Partnership with existing charitable platforms
- [ ] Tax receipt generation (zero-knowledge proofs)
- [ ] Mobile wallet support (WalletConnect v2)

### 🌐 Phase 4: Ecosystem Expansion (Q3 2025)
- [ ] Multi-chain support (Polygon, BSC, Arbitrum)
- [ ] DAO governance for platform parameters
- [ ] Donation streaming (continuous encrypted contributions)
- [ ] Integration with traditional payment rails

---

## 🧪 Technology Stack

| Component | Technology |
|-----------|-----------|
| **Smart Contracts** | Solidity 0.8.24, FHEVM v0.9 |
| **Blockchain** | Ethereum Sepolia Testnet |
| **Frontend** | Next.js 15, React 19, TypeScript |
| **Styling** | Tailwind CSS 3.4 |
| **Wallet** | RainbowKit 2.2+, Wagmi 3.0 |
| **FHE SDK** | Zama Relayer SDK 0.3.0-5 |
| **Encryption** | TFHE-rs (lattice-based FHE) |
| **Build Tools** | pnpm, Hardhat, Turbo |

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the BSD-3-Clause-Clear License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Zama**: For pioneering FHEVM technology and providing excellent developer tools
- **Ethereum Foundation**: For the robust blockchain infrastructure
- **RainbowKit Team**: For the seamless wallet integration experience
- **Open Source Community**: For countless libraries and tools that made this possible

---

## 📞 Contact & Support

- **Demo**: [http://localhost:3000](http://localhost:3000) (local development)
- **Contract**: [View on Sepolia Etherscan](https://sepolia.etherscan.io/address/0xB4e16D8387D3d0De9e88720184992f107926eD96)
- **Documentation**: [Zama FHEVM Docs](https://docs.zama.org/fhevm)

---

## ⚠️ Disclaimer

**This is a demonstration project deployed on Ethereum Sepolia testnet.** 

- No real funds are collected or distributed
- Smart contracts have not been audited for production use
- Use at your own risk in production environments
- Always test thoroughly before deploying on mainnet

---

**Built with ❤️ and 🔐 by the SecretGive Team**

*Empowering anonymous generosity, one encrypted donation at a time.*
