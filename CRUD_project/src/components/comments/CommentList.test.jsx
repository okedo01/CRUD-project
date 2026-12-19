import { render, screen } from "@testing-library/react";
import CommentList from "./CommentList";
import userEvent from "@testing-library/user-event";

describe("CommentList component", () => {
    it("Should display comments", () => {
        const comments = [
            {
                id: 1,
                content: "This is my first comment",
                createdAt: "1 day ago",
                score: 5,
                user: {
                    username: "amyrobson",
                    image: {
                        png: "/images/avatar.png",
                    },
                },
                replies: [],
            },
        ];

        render(
            <CommentList
                comments={comments}
                currentUser={{ username: "juliusomo" }}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteComment={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                resetComments={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(
            screen.getByText("This is my first comment")
        ).toBeInTheDocument();
    });

    it("Should display multiple comments", () => {
        const comments = [
            {
                id: 1,
                content: "First comment",
                createdAt: "1 day ago",
                score: 5,
                user: {
                    username: "amyrobson",
                    image: { png: "/images/avatar.png" },
                },
                replies: [],
            },
            {
                id: 2,
                content: "Second comment",
                createdAt: "2 days ago",
                score: 3,
                user: {
                    username: "maxblagun",
                    image: { png: "/images/avatar2.png" },
                },
                replies: [],
            },
        ];

        render(
            <CommentList
                comments={comments}
                currentUser={{ username: "juliusomo" }}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteComment={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                resetComments={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(screen.getByText("First comment")).toBeInTheDocument();
        expect(screen.getByText("Second comment")).toBeInTheDocument();
    });

    it("Should call resetComments when Reset button is clicked", async () => {
        const user = userEvent.setup();
        const resetComments = vi.fn();

        render(
            <CommentList
                comments={[]}
                currentUser={{ username: "juliusomo" }}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteComment={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                resetComments={resetComments}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: "Reset" }));

        expect(resetComments).toHaveBeenCalledTimes(1);
    });

    it("Should not display comments when the array is empty", () => {
        render(
            <CommentList
                comments={[]}
                currentUser={{ username: "juliusomo" }}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteComment={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                resetComments={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(screen.queryByText("First comment")).not.toBeInTheDocument();
    });
});