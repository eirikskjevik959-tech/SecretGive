import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  console.log("Deploying SecretDonation contract...");
  console.log("Deployer address:", deployer);

  const secretDonation = await deploy("SecretDonation", {
    from: deployer,
    args: [],
    log: true,
    autoMine: true,
  });

  console.log(`✅ SecretDonation deployed to: ${secretDonation.address}`);
  console.log(`Transaction hash: ${secretDonation.transactionHash}`);
};

export default func;
func.tags = ["SecretDonation"];


