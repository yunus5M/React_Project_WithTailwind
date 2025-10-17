import { User } from "lucide-react";
import { useState } from "react";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = () => {
        console.log(username, password, rememberMe);
        window.location.href = "/";

    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-l from-orange-200 via-white to-orange-200">
            <div className="sm:w-full md:w-[20%] h-[60vh] lg:w-[20%] xl:w-[20%] rounded-[5%] p-4 flex  items-center flex-col">
                <div className="w-[50%] h-[10%]  flex flex-row justify-center items-center ">
                    <h1 className="text-orange-500 text-2xl font-bold ">USER</h1>
                    <h1 className="text-2xl font-bold  ">LOGIN</h1>
                </div>
                <div className="w-[50%] h-[10%]  flex flex-col justify-center items-center  ">
                    <User size={60} />
                </div>
                <div className="w-full flex flex-col  items-center   mt-10 p-3 gap-y-4">
                    <input type="text"
                        placeholder="Username"
                        className="w-full p-2 rounded-md bg-black text-white "
                        value={username} onChange={(e) => setUsername(e.target.value)} />
                    <input type="password"
                        placeholder="Password"
                        className="w-full p-2 rounded-md bg-black text-white "
                        value={password} onChange={(e) => setPassword(e.target.value)} />
                    <div className="w-full flex flex-row items-center ">
                        <input
                            type="checkbox"
                            placeholder="Remember me"
                            className="mr-2 p-2 rounded-md bg-black text-white"
                            checked={rememberMe}
                            onChange={() => setRememberMe(!rememberMe)}
                        />
                        <span className="text-black text-l text-bold">Remember me</span>
                    </div>
                    <button type="submit" className="w-full p-2 rounded-md bg-orange-500 text-white border-2" onClick={handleSubmit}>Send</button>
                </div>

            </div>

        </div>
    );
}   