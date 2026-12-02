import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import API from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("finsight_user") || "null"
            );
        } catch {
            return null;
        }
    });

    const [loading, setLoading] = useState(
        Boolean(localStorage.getItem("finsight_token"))
    );

    useEffect(() => {
        const token = localStorage.getItem("finsight_token");

        if (!token) {
            setLoading(false);
            return;
        }

        API.get("/api/auth/me")
            .then(() => {
                const saved = localStorage.getItem("finsight_user");

                if (saved) {
                    setUser(JSON.parse(saved));
                }
            })
            .catch(() => {
                localStorage.removeItem("finsight_token");
                localStorage.removeItem("finsight_user");
                setUser(null);
            })
            .finally(() => setLoading(false));
    }, []);

    const login = async (credentials) => {
        const { data } = await API.post(
            "/api/auth/login",
            credentials
        );

        localStorage.setItem("finsight_token", data.token);
        localStorage.setItem(
            "finsight_user",
            JSON.stringify(data.user)
        );

        setUser(data.user);

        return data;
    };

    const register = async (details) => {
        return (await API.post("/api/auth/register", details)).data;
    };

    const logout = () => {
        localStorage.removeItem("finsight_token");
        localStorage.removeItem("finsight_user");

        setUser(null);
    };

    const value = useMemo(
        () => ({
            user,
            loading,
            login,
            register,
            logout
        }),
        [user, loading]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);