import { render, screen } from "@testing-library/react";
import ReplyList from "./ReplyList";
import userEvent from "@testing-library/user-event";

describe("ReplyList component", () => {

    const replies = [
        {
            id: 1,
            content: "I agree with your opinion",
            replyingTo: "amyrobson",
            createdAt: "1 day ago",
            score: 4,
            user: {
                username: "juliusomo",
                image: {
                    png: "/images/avatar.png"
                }
            }
        },
        {
            id: 2,
            content: "Thanks for sharing",
            replyingTo: "juliusomo",
            createdAt: "2 days ago",
            score: 3,
            user: {
                username: "maxblagun",
                image: {
                    png: "/images/avatar.png"
                }
            }
        }
    ];

    const currentUser = {
        username: "juliusomo"
    };

    it("Should display reply content", () => {
        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(screen.getByText("I agree with your opinion")).toBeInTheDocument();
    });

    it("Should display multiple replies", () => {
        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(screen.getByText("I agree with your opinion")).toBeInTheDocument();
        expect(screen.getByText("Thanks for sharing")).toBeInTheDocument();
    });

    it("Should display the replyingTo username", () => {
        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(screen.getByText("@amyrobson")).toBeInTheDocument();
        expect(screen.getByText("@juliusomo")).toBeInTheDocument();
    });

    it("Should call openDeleteModal when DELETE is clicked", async () => {
        const user = userEvent.setup();
        const openDeleteModal = vi.fn();

        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={openDeleteModal}
            />
        );

        await user.click(screen.getByRole("button", { name: /DELETE/i }));

        expect(openDeleteModal).toHaveBeenCalledTimes(1);

        expect(openDeleteModal).toHaveBeenCalledWith({
            type: "reply",
            commentId: 10,
            replyId: 1
        });
    });

    it("Should display EditForm when EDIT is clicked", async () => {
        const user = userEvent.setup();

        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: /EDIT/i }));

        expect(screen.getByDisplayValue("I agree with your opinion")).toBeInTheDocument();
    });

    it("Should call editReply with the correct arguments when SAVE is clicked", async () => {
        const user = userEvent.setup();
        const editReply = vi.fn();

        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={editReply}
                openDeleteModal={() => { }}
            />
        );

        // Click EDIT
        await user.click(screen.getByRole("button", { name: /EDIT/i }));

        // Change the reply content
        const textarea = screen.getByDisplayValue("I agree with your opinion");

        await user.clear(textarea);
        await user.type(textarea, "This is my updated reply");

        // Click SAVE
        await user.click(screen.getByRole("button", { name: /SAVE/i }));

        // Check the function call
        expect(editReply).toHaveBeenCalledTimes(1);

        expect(editReply).toHaveBeenCalledWith(
            10,
            1,
            "This is my updated reply"
        );
    });

    it("Should call upvote with comment ID and reply ID when + is clicked", async () => {
        const user = userEvent.setup();
        const upvote = vi.fn();

        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={upvote}
                downvote={() => { }}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getAllByRole("button", { name: "+" })[0]);

        expect(upvote).toHaveBeenCalledTimes(1);

        expect(upvote).toHaveBeenCalledWith(10, 1);
    });

    it("Should call downvote with comment ID and reply ID when - is clicked", async () => {
        const user = userEvent.setup();
        const downvote = vi.fn();

        render(
            <ReplyList
                replies={replies}
                commentId={10}
                currentUser={currentUser}
                upvote={() => { }}
                downvote={downvote}
                addReply={() => { }}
                deleteReply={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getAllByRole("button", { name: "-" })[0]);

        expect(downvote).toHaveBeenCalledTimes(1);

        expect(downvote).toHaveBeenCalledWith(10, 1);
    });
});