import React, { useEffect, useState } from "react";

function UpdatePage() {
    const [CurrentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());

        }, 1000);

        return () => clearInterval(timer);
    }, []
    );
    return (
        <div>
            <h1>welcome to the React Timezone</h1>
            <p>CurrentTime: {CurrentTime}</p>
        </div>
    );
} export default UpdatePage;