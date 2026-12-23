1. .withRetry()
Imagine you have a LangChain application that sends a question to Gemini.

Sometimes Gemini might fail because:
- Temporary network issue.
- API server is busy.
- Rate limit is reached.
- Temporary service error.
Instead of immediately showing an error to the user, you can tell LangChain:

"If this task fails, try it again."

That's the purpose of .withRetry().

======================================
             Image(check for understanding)
======================================

For example, you can configure a maximum of three attempts.

Important: .withRetry() doesn't fix the API error. It simply gives the operation another chance.
Practical use
Suppose your application uses Gemini to generate a summary of an uploaded PDF.

If Gemini temporarily fails, .withRetry() can automatically try the request again instead of immediately returning an error.
When should you use it?
- Temporary network failures.
- Temporary API server errors.
- Occasional rate-limit errors, where retrying is appropriate.
Don't blindly retry every error. For example, an invalid API key won't become valid by retrying.