1. StringOutputParser: Extracts plain text from the LLM response and returns a normal JavaScript string.

2. JsonOutputParser: Converts the LLM's JSON text response into a JavaScript object.

3. Zod Structured Output: Defines an expected data structure using Zod and asks the LLM to return data in that structure.

4. safeParse(): Validates data against a Zod schema and returns success or validation errors without throwing an exception.