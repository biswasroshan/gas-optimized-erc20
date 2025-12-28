const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GasToken", function () {
  let owner, user1, user2, token;

  beforeEach(async () => {
    [owner, user1, user2] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("GasToken");
    token = await Token.deploy();
    await token.waitForDeployment();
  });

  it("should give initial supply to owner", async () => {
    const supply = await token.totalSupply();
    const ownerBal = await token.balanceOf(owner.address);
    expect(ownerBal).to.equal(supply);
  });

  it("owner should mint tokens", async () => {
    await token.mint(user1.address, 100);
    expect(await token.balanceOf(user1.address)).to.equal(100);
  });

  it("owner should not be required to burn", async () => {
    await token.mint(owner.address, 500);
    await token.burn(200);
    expect(await token.balanceOf(owner.address)).to.be.gt(0);
  });

  it("should snapshot balances", async () => {
    const snapId = await token.snapshot();
    expect(snapId).to.not.be.equal(0);
  });
  it("should allow permit signature approval", async () => {
  const value = ethers.parseUnits("50", 18);
  const deadline = ethers.MaxUint256;

  const permitData = {
    owner: owner.address,
    spender: user1.address,
    value,
    nonce: await token.nonces(owner.address),
    deadline,
  };

  const signature = await owner.signTypedData(
    {
      name: "GasToken",
      version: "1",
      chainId: 31337,
      verifyingContract: await token.getAddress(),
    },
    {
      Permit: [
        { name: "owner", type: "address" },
        { name: "spender", type: "address" },
        { name: "value", type: "uint256" },
        { name: "nonce", type: "uint256" },
        { name: "deadline", type: "uint256" },
      ],
    },
    permitData
  );

  const { v, r, s } = ethers.Signature.from(signature);

  await token.permit(owner.address, user1.address, value, deadline, v, r, s);

  expect(await token.allowance(owner.address, user1.address)).to.equal(value);
});


it("should transfer tokens between accounts", async () => {
  await token.transfer(user1.address, 100);
  expect(await token.balanceOf(user1.address)).to.equal(100);
  expect(await token.balanceOf(owner.address)).to.be.lt(await token.totalSupply());
});

});
