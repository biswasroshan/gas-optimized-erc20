const hre = require("hardhat");

async function main() {
  const GasToken = await hre.ethers.getContractFactory("GasToken");
  const token = await GasToken.deploy();
  await token.waitForDeployment();

  console.log("GasToken deployed at:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
