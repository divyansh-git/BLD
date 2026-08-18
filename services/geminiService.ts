/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`Server returned status: ${response.status}`);
    }

    const data = await response.json();
    return data.reply || "I didn't catch that. Could you please rephrase or book a call with our team?";
  } catch (error) {
    console.error("Chat service error:", error);
    return "I'm having trouble connecting right now. Please feel free to book a direct strategy call via our calendar!";
  }
};
