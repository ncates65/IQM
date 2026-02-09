// Node.js v18+ has native fetch. No need to require anything.
async function testBackend() {
    try {
        console.log('Sending request to http://localhost:3000/chat...');
        const response = await fetch('http://localhost:3000/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt: 'Hello from verification script!' }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Server Error (${response.status}):`, errorText);
            return;
        }

        const data = await response.json();
        console.log('Response from server:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Connection Error:', error.message);
    }
}

testBackend();
