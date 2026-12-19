import { render, screen } from "@testing-library/react";
import Commet from "./Commet";
import userEvent from "@testing-library/user-event";

describe("Commet component", () => {
    const comment = {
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
    };

    const currentUser = {
        username: "juliusomo",
    };

    it("Should display the comment content", () => {
        render(
            <Commet
                comment={comment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        expect(
            screen.getByText("This is my first comment")
        ).toBeInTheDocument();
    });

    it("Should display ReplyForm when reply button is clicked", async () => {
        const user = userEvent.setup();

        render(
            <Commet
                comment={comment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: "reply" }));

        expect(
            screen.getByPlaceholderText("Write your reply...")
        ).toBeInTheDocument();
    });

    it("Should call addReply when a reply is submitted", async () => {
        const user = userEvent.setup();
        const addReply = vi.fn();

        render(
            <Commet
                comment={comment}
                currentUser={currentUser}
                addReply={addReply}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        // Open the reply form
        await user.click(screen.getByRole("button", { name: "reply" }));

        // Find the textarea
        const textarea = screen.getByPlaceholderText("Write your reply...");

        // Type a reply
        await user.type(textarea, "This is my reply");

        // Submit the reply
        await user.click(screen.getByRole("button", { name: "REPLY" }));

        // Check whether addReply received the correct information
        expect(addReply).toHaveBeenCalledTimes(1);
        expect(addReply).toHaveBeenCalledWith("This is my reply", comment.id);
    });

    it("Should display EditForm when EDIT button is clicked", async () => {
        const user = userEvent.setup();

        const ownComment = {
            ...comment,
            user: {
                ...comment.user,
                username: "juliusomo",
            },
        };

        render(
            <Commet
                comment={ownComment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: /EDIT/i }));

        expect(screen.getByDisplayValue("This is my first comment"))
            .toBeInTheDocument();
    });

    it("Should call editComment when edited comment is saved", async () => {
        const user = userEvent.setup();
        const editComment = vi.fn();

        const ownComment = {
            ...comment,
            user: {
                ...comment.user,
                username: "juliusomo",
            },
        };

        render(
            <Commet
                comment={ownComment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={editComment}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        // Open the edit form
        await user.click(screen.getByRole("button", { name: /EDIT/i }));

        // Change the existing comment
        const textarea = screen.getByDisplayValue("This is my first comment");

        await user.clear(textarea);
        await user.type(textarea, "This is my updated comment");

        // Save the changes
        await user.click(screen.getByRole("button", { name: /SAVE/i }));

        // Verify the callback
        expect(editComment).toHaveBeenCalledTimes(1);

        expect(editComment).toHaveBeenCalledWith(
            comment.id,
            "This is my updated comment"
        );
    });

    it("Should call openDeleteModal when DELETE is clicked", async () => {
        const user = userEvent.setup();
        const openDeleteModal = vi.fn();

        const ownComment = {
            ...comment,
            user: {
                ...comment.user,
                username: "juliusomo",
            },
        };

        render(
            <Commet
                comment={ownComment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={openDeleteModal}
            />
        );

        await user.click(screen.getByRole("button", { name: /DELETE/i }));

        expect(openDeleteModal).toHaveBeenCalledTimes(1);

        expect(openDeleteModal).toHaveBeenCalledWith({
            type: "comment",
            commentId: comment.id,
        });
    });

    it("Should call upvote with the comment ID when + is clicked", async () => {
        const user = userEvent.setup();
        const upvote = vi.fn();

        render(
            <Commet
                comment={comment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={upvote}
                downvote={() => { }}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: "+" }));

        expect(upvote).toHaveBeenCalledTimes(1);
        expect(upvote).toHaveBeenCalledWith(comment.id);
    });

    it("Should call downvote with the comment ID when - is clicked", async () => {
        const user = userEvent.setup();
        const downvote = vi.fn();

        render(
            <Commet
                comment={comment}
                currentUser={currentUser}
                addReply={() => { }}
                upvote={() => { }}
                downvote={downvote}
                deleteReply={() => { }}
                editComment={() => { }}
                editReply={() => { }}
                openDeleteModal={() => { }}
            />
        );

        await user.click(screen.getByRole("button", { name: "-" }));

        expect(downvote).toHaveBeenCalledTimes(1);
        expect(downvote).toHaveBeenCalledWith(comment.id);
    });
});