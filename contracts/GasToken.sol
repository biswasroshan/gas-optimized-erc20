// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Snapshot.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/draft-ERC20Permit.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GasToken is ERC20, ERC20Snapshot, ERC20Permit, Ownable {
    address public immutable tokenOwner;

    constructor()
        ERC20("GasToken", "GST")
        ERC20Permit("GasToken")
        Ownable()
    {
        tokenOwner = msg.sender;

        unchecked {
            _mint(msg.sender, 1_000_000 * 1e18);
        }
    }

    function mint(address to, uint256 amount) external onlyOwner {
        unchecked {
            _mint(to, amount);
        }
    }

    function burn(uint256 amount) external {
        uint256 bal = balanceOf(msg.sender);
        require(bal >= amount, "Not enough");

        unchecked {
            _burn(msg.sender, amount);
        }
    }

    function snapshot() external onlyOwner returns (uint256) {
        return _snapshot();
    }

    /// required for ERC20Snapshot + ERC20 override in OZ v4
    function _beforeTokenTransfer(address from, address to, uint256 amount)
        internal
        override(ERC20, ERC20Snapshot)
    {
        super._beforeTokenTransfer(from, to, amount);
    }
}
