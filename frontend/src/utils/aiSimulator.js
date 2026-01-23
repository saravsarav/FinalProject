
/**
 * Simulates an AI agent processing natural language instructions to modify JSON data.
 * @param {Object} currentData - The current JSON object.
 * @param {String} instruction - The user's natural language instruction.
 * @returns {Object} The modified JSON object.
 */
export const processNaturalLanguageChange = (currentData, instruction) => {
    // Clone data to avoid mutations
    const newData = JSON.parse(JSON.stringify(currentData));
    const lowerInstr = instruction.toLowerCase();

    // Heuristics for demo purposes

    // 1. "Change [key] to [value]"
    // Regex: change/update/set (key) to (value)
    const updateMatch = lowerInstr.match(/(?:change|update|set)\s+(\w+)\s+(?:to|as)\s+(.+)/);
    if (updateMatch) {
        const key = updateMatch[1];
        let value = updateMatch[2];

        // Basic type inference
        if (value === 'true') value = true;
        else if (value === 'false') value = false;
        else if (!isNaN(value)) value = Number(value);
        else {
            // Remove quotes if user added them
            value = value.replace(/^["']|["']$/g, '');
        }

        newData[key] = value;
        return newData;
    }

    // 2. "Add [key] [value]" or "Add field [key]..."
    const addMatch = lowerInstr.match(/(?:add|create)\s+(?:field\s+)?(\w+)\s+(?:with value\s+|as\s+|to\s+|:)(.+)/);
    if (addMatch) {
        const key = addMatch[1];
        let value = addMatch[2].trim();

        if (value === 'true') value = true;
        else if (value === 'false') value = false;
        else if (!isNaN(value)) value = Number(value);
        else {
            value = value.replace(/^["']|["']$/g, '');
        }

        newData[key] = value;
        return newData;
    }

    // 3. "Remove [key]"
    const removeMatch = lowerInstr.match(/(?:remove|delete|drop)\s+(\w+)/);
    if (removeMatch) {
        const key = removeMatch[1];
        delete newData[key];
        return newData;
    }

    // Capture generic edits if instruction is just content
    // If specifically "content", update content
    if (lowerInstr.includes("content")) {
        // Assume the rest is content? Too risky.
    }

    return newData;
};
