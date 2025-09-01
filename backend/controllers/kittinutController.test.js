const { getContractdETH } = require("./kittinutController");
const dETHAPI = require("../../lib/abis/dETH.json");

// Mock the entire ethers module
jest.mock("ethers", () => ({
  JsonRpcProvider: jest.fn(() => ({
    // Add any provider methods you need to mock
  })),
  Contract: jest.fn(() => ({
    getAddress: jest
      .fn()
      .mockReturnValue("0x1234567890123456789012345678901234567890"),
    symbol: jest.fn().mockResolvedValue("dETH"),
    totalSupply: jest.fn().mockResolvedValue("100000000000000000000"),
    name: jest.fn().mockResolvedValue("Derivative ETH"),
    owner: jest
      .fn()
      .mockResolvedValue("0x0987654321098765432109876543210987654321"),
  })),
  formatEther: jest.fn((value) => "100"),
  parseEther: jest.fn((value) => "100000000000000000000"),
}));

describe("getContractdETH", () => {
  let mockReq;
  let mockRes;
  let mockNext;

  beforeEach(() => {
    mockReq = {
      params: {
        contractAddress: "0x1234567890123456789012345678901234567890",
      },
    };
    mockRes = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
    mockNext = jest.fn();
  });

  it("should return contract details when valid contract address is provided", async () => {
    await getContractdETH(mockReq, mockRes, mockNext);
    await new Promise(process.nextTick);
    expect(mockRes.send).toHaveBeenCalledWith({
      message: "Connected to contract",
      name: "Derivative ETH",
      address: "0x1234567890123456789012345678901234567890",
      symbol: "dETH",
      totalSupply: "100 ETH",
      owner: "0x0987654321098765432109876543210987654321",
    });
  });

  it("should return error when invalid contract address is provided", async () => {
    const ethers = require("ethers");
    ethers.Contract.mockImplementationOnce(() => {
      throw new Error();
    });

    await getContractdETH(mockReq, mockRes, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.send).toHaveBeenCalledWith({
      message: "Invalid contract ERC-20 format",
    });
  });
});
