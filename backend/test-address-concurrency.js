
const BASE_URL = "http://localhost:5000/api/customers/addresses";

const ADDRESS_IDS = [
    "6b00609f246f53a1770f1b7f",
    "6b0060d3246f53a1770f1b80",
];

// Paste Customer B's current JWT token here.
// Do not share the token.
const TOKEN = process.env.CUSTOMER_TEST_TOKEN;

async function runTest() {
    if (!TOKEN) {
        throw new Error("CUSTOMER_TEST_TOKEN is missing");
    }

    const requests = ADDRESS_IDS.map((id) =>
        fetch(`${BASE_URL}/${id}/default`, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${TOKEN}`,
            },
        }).then(async (response) => ({
            status: response.status,
            body: await response.json(),
        }))
    );

    const results = await Promise.allSettled(requests);

    console.log("Concurrent PATCH results:");
    console.log(JSON.stringify(results, null, 2));

    const response = await fetch(BASE_URL, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });

    if (!response.ok) {
        throw new Error(`GET addresses failed: ${response.status}`);
    }

    const data = await response.json();
    const addresses = data.data?.addresses || [];

    const defaultAddresses = addresses.filter(
        (address) => address.isDefault === true
    );

    console.log("Default address count:", defaultAddresses.length);
    console.log("Default address IDs:", defaultAddresses.map(a => a._id));

    if (defaultAddresses.length !== 1) {
        throw new Error("FAILED: Expected exactly one default address");
    }

    console.log("PASSED: Exactly one default address exists");
}

runTest().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
