const HDWalletProvider = require('@truffle/hdwallet-provider');
const mnemonic = "garbage voyage split broom denial mango hollow sheriff carpet bean own smart";
const infuraKey = "6924e5812bb240b4ae849619e9f84887";


let mochaOptions = {
  enableTimeouts: false,
  before_timeout: 0,
  test_timeout: 0,
};

if (process.env.SOLIDITY_COVERAGE) {
  mochaOptions = {
    enableTimeouts: false,
    grep: /@gas/,
    invert: true,
    before_timeout: 0,
    test_timeout: 0,
  };
}


 module.exports = {
  contracts_build_directory: './build/ethereum-contracts',

  contracts_directory: './contracts/ethereum',
	 networks: {
		 development: {
			 host: "127.0.0.1", // Localhost (default: none)
			 port: 8545, // Standard Ethereum port (default: none)
			 network_id: "*", // Any network (default: none)
		 },
		 polygon_infura_testnet: {
			provider: () => new HDWalletProvider({
			  mnemonic: {
				phrase: mnemonic
			  },
			  providerOrUrl:
			   "https://polygon-mumbai.infura.io/v3/13c8649bf3cd4dc5b7361bc3bc371afe"
			}),
			network_id: 80001,
			confirmations: 2,
			timeoutBlocks: 200,
			skipDryRun: true,
			chainId: 80001
		  },
		 test: {
			 host: "127.0.0.1", // Localhost (default: none)
			 port: 8545,
			 network_id: "*",
		 },
		 ganacheUI: {
			 host: "127.0.0.1", // Localhost (default: none)
			 port: 7545, // Standard Ethereum port (default: none)
			 network_id: "*", // Any network (default: none)
		 },
		 coverage: {
			 host: "127.0.0.1", // Localhost (default: none)
			 network_id: "*",
			 port: 8555, // <-- If you change this, also set the port option in .solcover.js.
			 gas: 0xfffffffffff, // <-- Use this high gas value
			 gasPrice: 0x01, // <-- Use this low gas price
		 },
		 rinkeby: {
			 provider: () =>
				 new HDWalletProvider(
					 'taxi chair daughter barely east coach tackle inhale sad thank volcano raccoon',
					 `https://rinkeby.infura.io/v3/6924e5812bb240b4ae849619e9f84887`
				 ),
			 network_id: 4,
			 skipDryRun: true, // Skip dry run before migrations? (default: false for public nets )
		 },
		  //polygon testnet
		  polygon_testnet: {
			provider: () => new HDWalletProvider({
			  mnemonic: {
				phrase: mnemonic
			  },
			  providerOrUrl:  `https://rpc-mumbai.matic.today`,
			  chainId: 80001
			}),
			network_id: 80001,
			confirmations: 2,
			timeoutBlocks: 200,
			skipDryRun: true,
			chainId: 80001
		  },
		 kovan: {
			 provider: () =>
				 new HDWalletProvider(
					 mnemonic,
					 `https://kovan.infura.io/v3/${infuraKey}`
				 ),
			 gasPrice: 1000000000,
			 network_id: 42,
			 skipDryRun: true, // Skip dry run before migrations? (default: false for public nets )
		 },
		 ropsten: {
			 provider: () =>
				 new HDWalletProvider(
					 mnemonic,
					 `https://ropsten.infura.io/v3/${infuraKey}`
				 ),
			 network_id: 3,
			 skipDryRun: true, // Skip dry run before migrations? (default: false for public nets )
		 },
		 mainnet: {
			 provider: () =>
				 new HDWalletProvider(
					 mnemonic,
					 `https://mainnet.infura.io/v3/${infuraKey}`
				 ),
			 gasPrice: 25000000000,
			 timeoutBlocks: 4000,
			 network_id: 1,
			 skipDryRun: false, // Skip dry run before migrations? (default: false for public nets )
		 },
	 },
 
	 // Set default mocha options here, use special reporters etc.
	 mocha: mochaOptions,
 
	 compilers: {
		 solc: {
			 version: "0.8.7", // Fetch exact version from solc-bin (default: truffle's version)
			 settings: {
				 // See the solidity docs for advice about optimization and evmVersion
				 optimizer: {
					 enabled: true,
					 runs: 200,
				 },
			 },
		 },
	 },
	 plugins: ["truffle-contract-size"],
 };
 