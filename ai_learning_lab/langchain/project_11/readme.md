.stream() – Receive generated output progressively
Simple definition: .stream() allows you to receive the LLM's response in small chunks instead of waiting for the complete response.

Imagine you ask Gemini:

"What is Node.js?"

With .invoke(), Gemini generates the complete answer first, then sends it to you.

With .stream(), Gemini starts sending the answer piece by piece as it generates it.


======================================
             Image(check for understanding)
======================================

3. Where is .stream() useful?
For example, imagine you are building an AI chatbot.
- User sends a question.
- Gemini starts generating the answer.
- Your frontend displays the answer as it arrives.
- The user doesn't have to wait for the complete response before seeing anything.

This is commonly called streaming response or token streaming.

4. .invoke() vs .batch() vs .stream()
Method	Purpose
.invoke()	Process one input and get the complete response.
.batch()	Process multiple inputs and get multiple results.
.stream()	Process one input and receive output progressively.

One important point: .stream() does not mean Gemini thinks faster. It means the output is delivered progressively, improving the experience because the user can start reading earlier.