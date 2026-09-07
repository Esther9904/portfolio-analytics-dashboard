import { useTheme } from "../context/ThemeContext";
export default function WidgetCard({ children }) {
    const {theme} = useTheme()
    return (
        <div className={`${theme.cardAccent} p-4 rounded bg-white min-w-[320px] min-h-[200px]`} >
            {children}
        </div>
    );
};