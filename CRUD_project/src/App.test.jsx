import { render, screen } from "@testing-library/react";
import App from "./App";
import data from "./Data/data.json";
import userEvent from "@testing-library/user-event";

describe("App component", () => {

    beforeEach(() => {
        localStorage.clear();
    });

    it("Should display the initial comments", () => {
    render(<App />);

    data.comments.forEach((comment) => {
        expect(
            screen.getByText((content) =>
                content.includes(comment.content)
            )
        ).toBeInTheDocument();
    });
});

});