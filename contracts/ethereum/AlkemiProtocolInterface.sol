// SPDX-License-Identifier: MIT
pragma solidity 0.8.11;

interface AlkemiProtocolInterface{
    function getCollateralMarketsLength() external view returns (uint256);
    function assetPrices(address asset) external view returns (uint256);
    function getAccountLiquidity(address account) external view returns (int256);
    function getSupplyBalance(address account, address asset) external view returns (uint256);
    function _suspendMarket(address asset) external returns (bool);
    function _setRiskParameters(uint256 collateralRatioMantissa,uint256 liquidationDiscountMantissa) external returns (bool);
    function _withdrawEquity(address asset, uint256 amount) external;
    function setWethAddress(address wethContractAddress) external returns (bool);
    function calculateAccountValues(address userAddress) external view returns (uint256,uint256);
    function setRewardControlAddress(address _rewardControl) external returns (bool);
    function _acceptAdmin() external;
}