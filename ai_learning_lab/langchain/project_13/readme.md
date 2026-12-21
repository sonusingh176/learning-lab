2. .withFallbacks()
Now imagine something different.

Your application uses Gemini as its primary LLM.

But Gemini's service is unavailable.

What should happen?

You can configure another LLM, such as OpenAI, as a backup.

That's exactly what .withFallbacks() does.

In simple words:

"If my primary task fails, use another task to complete the same work."

======================================
             Image(check for understanding)
======================================

ou can even configure multiple fallbacks:
1. Primary: Gemini
2. First fallback: OpenAI
3. Second fallback: Another compatible model
LangChain tries them in order until one succeeds. 
LangChain Reference+1

Practical use
Suppose you are building an AI chatbot.

You want your chatbot to keep responding even if one LLM provider experiences downtime.

You can configure fallback models so that your application has another option.
When should you use it?
- Primary LLM is unavailable.
- One API provider experiences downtime.
- You want another runnable to handle a failed task.



===================================
3. Difference between .withRetry() and .withFallbacks()


.withRetry()	                .withFallbacks()
Tries the same task again	|  Tries another task
Same model	                | Can use another model
Handles temporary failures	| Handles primary task failure
Example: Gemini → Gemini	| Example: Gemini → OpenAI

Remember with this simple example:
- .withRetry() = Try Gemini again.
- .withFallbacks() = Gemini failed, try OpenAI.

One more important point: You can combine both. For example, try Gemini up to three times, and if it still fails, switch to OpenAI.