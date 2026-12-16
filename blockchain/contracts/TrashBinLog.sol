// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title TrashBinLog — immutable audit trail for IoT sensor payloads (hash-only on-chain)
contract TrashBinLog {
    struct Reading {
        string binId;
        uint8 fillPercent;
        bytes32 dataHash;
        uint256 timestamp;
    }

    Reading[] private _readings;

    event ReadingLogged(
        uint256 indexed index,
        string binId,
        uint8 fillPercent,
        bytes32 dataHash
    );

    function logReading(
        string calldata binId,
        uint8 fillPercent,
        bytes32 dataHash
    ) external returns (uint256 index) {
        index = _readings.length;
        _readings.push(
            Reading({
                binId: binId,
                fillPercent: fillPercent,
                dataHash: dataHash,
                timestamp: block.timestamp
            })
        );
        emit ReadingLogged(index, binId, fillPercent, dataHash);
    }

    function count() external view returns (uint256) {
        return _readings.length;
    }

    function getReading(
        uint256 index
    )
        external
        view
        returns (
            string memory binId,
            uint8 fillPercent,
            bytes32 dataHash,
            uint256 timestamp
        )
    {
        Reading storage r = _readings[index];
        return (r.binId, r.fillPercent, r.dataHash, r.timestamp);
    }
}
