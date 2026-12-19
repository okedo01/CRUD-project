import {render, screen} from "@testing-library/react"
import Score from "./Score"

describe("Score componnt", () => {
    it("Should display the score", () => {
        render(
            <Score
                score={5}
                upvote={() => { }}
                downvote={() => { }}
            />
        );
        expect(screen.getByText("5")).toBeInTheDocument()
    })
})