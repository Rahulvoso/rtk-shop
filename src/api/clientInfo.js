let ipLoading = false;

export const loadClientIP = async () => {
    try {
        // Already stored
        const existingIP = localStorage.getItem("client_ip");

        if (existingIP) {
            return existingIP;
        }

        // Prevent parallel calls
        if (ipLoading) {
            return;
        }

        ipLoading = true;

        const response = await fetch(
            "https://api.ipify.org?format=json"
        );

        const data = await response.json();

        localStorage.setItem(
            "client_ip",
            data.ip
        );

        console.log("Client IP:", data.ip);

        return data.ip;

    } catch (error) {
        console.error("IP fetch failed:", error);
    } finally {
        ipLoading = false;
    }
};