const dETHAPI = require("../../lib/abis/dETH.json");
const ethers = require("ethers");
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");

exports.getContractdETH = asyncErrorHandler(async (req, res, next) => {
  const contractAddress = req.params.contractAddress;
  try {
    const provider = new ethers.JsonRpcProvider("http://localhost:8545");
    const contract = new ethers.Contract(contractAddress, dETHAPI, provider);
    const onChainContractAddress = await contract.getAddress();
    const symbol = await contract.symbol();
    const totalSupply = await contract.totalSupply();
    const name = await contract.name();
    const owner = await contract.owner();
    res.status(200).send({
      message: "Connected to contract",
      name: name,
      address: onChainContractAddress,
      symbol: symbol,
      totalSupply: `${ethers.formatEther(totalSupply)} ETH`,
      owner: owner,
    });
  } catch (e) {
    res.status(400).send({
      message: "Invalid contract ERC-20 format",
    });
  }
});
