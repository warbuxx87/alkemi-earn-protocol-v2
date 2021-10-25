const AlkemiEarnPublic = artifacts.require('AlkemiEarnPublic');
const AlkemiEarnVerified = artifacts.require('AlkemiEarnVerified.sol');
const ChainLink = artifacts.require('ChainLink.sol');
const AlkemiWETH = artifacts.require('AlkemiWETH.sol');

module.exports = async function(deployer, accounts){
  
//   await deployer.deploy(ChainLink);
// 	const priceOracle = await ChainLink.deployed();
//   await deployer.deploy(AlkemiWETH);
// 	const alkEth = await AlkemiWETH.deployed();
  await deployer.deploy(AlkemiEarnPublic);
  const alkemiEarnPublic = await AlkemiEarnPublic.deployed();
  await deployer.deploy(AlkemiEarnVerified);
  const alkemiEarnVerified = await AlkemiEarnVerified.deployed();
  await deployer.deploy(ChainLink);
  const priceOracle = await ChainLink.deployed();
  await deployer.deploy(AlkemiWETH);
  const alkEth = await AlkemiWETH.deployed();

  // const alkemiEarnPublic = 0xFB24f69Fb304a6696E303b2102CFd897f3a9f839;
  // const alkemiEarnVerified = 0x65ec27C8F963EBE0590b27Ee232c1830CBCB79bC;
  // const priceOracle = 0x37d76f34B7b54e2483eB87f17A1604AC95fF4a75;
  // const alkEth = 0x5d4A84dF941C115E77655622c66a83C27C2cDA0C;


  await alkemiEarnPublic._adminFunctions(
      0xB7bFbc2Cf0167Eb2945247C18dd7Caa28D9C39f0,
			priceOracle.address,
			false,
			1000000000000000,
			0
		);
    //DAI
		await priceOracle.addAsset(
			0x5592ec0cfb4dbc12d3ab100b257153436a1f0fea,
			0x74825DbC8BF76CC4e9494d0ecB210f676Efa001D
		);
    //USDC
    await priceOracle.addAsset(
		0x4dbcdf9b62e891a7cec5a2568c3f4faf9e8abe2b,
		0xdCA36F27cbC4E38aE16C4E9f99D39b42337F6dcf
		);
    //ETH
    await priceOracle.addAsset(
		0xc778417E063141139Fce010982780140Aa0cD5Ab,
		0x8A753747A1Fa494EC906cE90E9f37563A8AF630e
		);
		//BTC
		await priceOracle.addAsset(
			0x577d296678535e4903d59a4c929b718e1d575e0a,
			0x2431452A0010a43878bF198e170F6319Af6d27F4
			);

    await alkemiEarnPublic.setWethAddress(
      alkEth.address
     );

    await alkemiEarnVerified._adminFunctions(
			0xB7bFbc2Cf0167Eb2945247C18dd7Caa28D9C39f0,
			priceOracle.address,
			false,
			1000000000000000,
			0,
			alkEth.address,
			alkEth.address
		);
   
    await alkemiEarnVerified.setWethAddress(
      alkEth.address
    );
    

};



//BTC Rate model - 0x283733895e03Cb65F0FcF49E1a65217F636C280e
//ETH Rate model - 0x642BD09f78dB5618E071F46B36217160cF65CbC6
//stable Rate model - 0x70A9C3457791c6a807D9CCd6fD23aeEa0d7f4364
//Alkemi ETH - 0xf4dB1e40AC72CF9063b12a7e78BFd9Dd6374FEA7
//chainLink - 0xEcCFf176e0eBdF6421957b0B63B47a4382ae8Af0