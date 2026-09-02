import WidgetCard from "./WidgetCard";
import { ThemeProvider } from "../context/ThemeContext";

export default {
    component: WidgetCard,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <Story />
            </ThemeProvider>
        ),
    ]
};

export const Default = {
    args: {
        children: <p>Example Widget content</p>
    }
}