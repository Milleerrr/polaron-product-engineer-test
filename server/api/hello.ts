export function handleHelloRequest() {
  return {
    message: "Hello World!",
    timestamp: new Date().toISOString(),
  };
}