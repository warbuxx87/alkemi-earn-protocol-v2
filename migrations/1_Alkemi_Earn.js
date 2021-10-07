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
  // await deployer.deploy(ChainLink);
	// const priceOracle = await ChainLink.deployed();
  // await deployer.deploy(AlkemiWETH);
	// const alkEth = await AlkemiWETH.deployed();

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
			0x001B3B4d0F3714Ca98ba10F6042DaEbF0B1B7b6F,
			0x0FCAa9c899EC5A91eBc3D5Dd869De833b06fB046
		);
    //USDC
    await priceOracle.addAsset(
			0x2058A9D7613eEE744279e3856Ef0eAda5FCbaA7e,
			0x572dDec9087154dC5dfBB1546Bb62713147e0Ab0
		);
    //ETH
    await priceOracle.addAsset(
			0x714550C2C1Ea08688607D86ed8EeF4f5E4F22323,
			0x0715A7794a1dc8e42615F059dD6e406A6594651A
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



