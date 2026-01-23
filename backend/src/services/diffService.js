const diff = require('deep-diff');

/**
 * Compares two objects and returns the differences.
 * @param {Object} oldData - The previous version of data.
 * @param {Object} newData - The new version of data.
 * @returns {Array} List of changes.
 */
exports.compare = (oldData, newData) => {
    const changes = diff.diff(oldData, newData);

    if (!changes) return [];

    return changes.map(change => {
        return {
            kind: change.kind, // 'N', 'D', 'E', 'A'
            path: change.path || [],
            lhs: change.lhs,
            rhs: change.rhs,
            index: change.index,
            item: change.item
        };
    });
};
