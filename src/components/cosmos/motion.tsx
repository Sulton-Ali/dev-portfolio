import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";

const STORAGE_KEY = "cosmos-motion";

type MotionContextValue = { moving: boolean; toggle: () => void };

const MotionContext = createContext<MotionContextValue | null>(null);

function readSavedChoice(): string | null {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

// Decides if the page moves: the visitor's own choice first, then the
// "reduce motion" setting of their device. The server renders a still page.
export function MotionProvider({ children }: { children: ReactNode }) {
	const [moving, setMoving] = useState(false);

	useEffect(() => {
		const saved = readSavedChoice();
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		setMoving(saved ? saved === "on" : !reduced);
	}, []);

	function toggle() {
		const next = !moving;
		setMoving(next);
		try {
			localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
		} catch {
			// Private mode: the choice then lasts for this visit only.
		}
	}

	return (
		<MotionContext.Provider value={{ moving, toggle }}>
			{children}
		</MotionContext.Provider>
	);
}

export function useMotion(): MotionContextValue {
	const value = useContext(MotionContext);
	if (!value) throw new Error("useMotion must be used within a MotionProvider");
	return value;
}
