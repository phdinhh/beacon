import { useEffect, useRef, useState } from "react";
import { Box, Button, Card, HStack, Input, Stack, Text } from "@chakra-ui/react";

const MAX_QUESTION_LENGTH = 300;
const FALLBACK_ERROR = "Couldn't reach Ask Beacon. Please try again.";

/**
 * Sends a question to the backend.
 *
 * @param {string} question
 * @returns {Promise<{ role: string, text: string }>} The message to show in the chat.
 */
async function fetchAnswer(question) {
  try {
    const response = await fetch("http://localhost:5000/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();

    // Error responses, including "try again in a minute", carry a friendly message
    return response.ok
      ? { role: "beacon", text: data.answer }
      : { role: "error", text: data.message ?? FALLBACK_ERROR };
  } catch {
    return { role: "error", text: FALLBACK_ERROR };
  }
}

/**
 * Displays the Ask Beacon chat box.
 *
 * Each question is answered on its own: earlier messages stay on screen
 * but are not sent to the backend.
 *
 * @returns {React.ReactElement} The chat component.
 */
const AskBeacon = () => {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const messageList = useRef(null);

  // Keep the newest message in view
  useEffect(() => {
    if (messageList.current) {
      messageList.current.scrollTop = messageList.current.scrollHeight;
    }
  }, [messages, sending]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = question.trim();
    if (!text || sending) return;

    setMessages((previous) => [...previous, { role: "user", text }]);
    setQuestion("");
    setSending(true);

    const reply = await fetchAnswer(text);
    setMessages((previous) => [...previous, reply]);
    setSending(false);
  };

  return (
    <Card.Root borderColor="rgba(255,255,255,0.2)" maxW="2xl" mx="2" mb="3">
      <Card.Body gap="3">
        <Card.Title>Ask Beacon</Card.Title>

        <Stack
          ref={messageList}
          role="log"
          aria-label="Ask Beacon conversation"
          gap="2"
          maxH="xs"
          overflowY="auto"
        >
          {messages.map((message, index) => (
            <Box
              key={index}
              alignSelf={message.role === "user" ? "flex-end" : "flex-start"}
              maxW="85%"
              px="3"
              py="2"
              borderRadius="md"
              bg={message.role === "user" ? "bg.emphasized" : "bg.muted"}
            >
              <Text
                textStyle="sm"
                whiteSpace="pre-wrap"
                overflowWrap="anywhere"
                color={message.role === "error" ? "fg.error" : undefined}
              >
                {message.text}
              </Text>
            </Box>
          ))}
          {sending && <Text textStyle="sm" color="fg.muted">Looking that up...</Text>}
        </Stack>

        <form onSubmit={handleSubmit}>
          <HStack gap="2">
            <Input
              aria-label="Your question"
              placeholder="What's open after 10pm?"
              value={question}
              maxLength={MAX_QUESTION_LENGTH}
              onChange={(event) => setQuestion(event.target.value)}
            />
            <Button type="submit" variant="outline" disabled={sending || !question.trim()}>
              Ask
            </Button>
          </HStack>
        </form>

        <Text textStyle="xs" color="fg.muted">
          AI answers can be wrong. Questions are sent to Google, so don't include personal info.
        </Text>
      </Card.Body>
    </Card.Root>
  );
};

export default AskBeacon;
