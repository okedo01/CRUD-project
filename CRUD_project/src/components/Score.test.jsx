import { render, screen } from "@testing-library/react"
import Score from "./Score"
import userEvent from '@testing-library/user-event';

describe("Score component", () => {
    it("Should display the score", () => {
        render(
            <Score
                score={5}
                upvote={() => { }}
                downvote={() => { }}
            />
        );
        expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("Should call upvote when plus button is clicked", async () => {
        const user = userEvent.setup();
        const upvote = vi.fn();

        render(
            <Score
                score={5}
                upvote={upvote}
                downvote={() => { }}
            />
        )
        await user.click(screen.getByRole("button", { name: "+" }))
        expect(upvote).toHaveBeenCalledTimes(1);
    })

    it("Should call downvote when minus button is clicked", async () => {
        const user = userEvent.setup();
        const downvote = vi.fn();

        render(
            <Score
                score={5}
                upvote={() => { }}
                downvote={downvote} />
        )
        await user.click(screen.getByRole("button", { name: "-" }))
        expect(downvote).toHaveBeenCalledTimes(1);
    });

})