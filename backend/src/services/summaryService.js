/**
 * Generates a human-readable summary from diffs using sophisticated phrasing.
 * @param {Array} diffs - List of changes from diffService.
 * @returns {String} Human readable summary.
 */
exports.generate = (diffs) => {
    if (!diffs || diffs.length === 0) {
        return "No significant changes detected.";
    }

    const sentences = [];

    diffs.forEach(change => {
        const path = change.path.join('.');
        const cleanVal = (val) => {
            if (typeof val === 'string') return `"${val}"`;
            return val;
        };

        if (change.kind === 'N') {
            sentences.push(`Added a new field '${path}' set to ${cleanVal(change.rhs)}`);
        } else if (change.kind === 'D') {
            sentences.push(`Removed the '${path}' field (was ${cleanVal(change.lhs)})`);
        } else if (change.kind === 'E') {
            sentences.push(`Updated '${path}' from ${cleanVal(change.lhs)} to ${cleanVal(change.rhs)}`);
        } else if (change.kind === 'A') {
            sentences.push(`Modified the list '${path}' at index ${change.index}`);
        }
    });

    if (sentences.length > 3) {
        return `Made ${sentences.length} changes: ${sentences.slice(0, 2).join(', ')}, and others.`;
    }

    return sentences.join('. ') + '.';
};
