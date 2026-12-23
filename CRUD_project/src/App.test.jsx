import { render, screen, within } from "@testing-library/react";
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

    it("Should add a new comment", async () => {
        const user = userEvent.setup();

        render(<App />);

        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "This is my new comment");

        await user.click(screen.getByRole("button", { name: "SEND" }));

        expect(
            screen.getByText("This is my new comment")
        ).toBeInTheDocument();
    });

    it("Should add a reply to an existing comment", async () => {
        const user = userEvent.setup();

        render(<App />);

        const replyButtons = screen.getAllByRole("button", {
            name: /reply/i
        });

        await user.click(replyButtons[0]);

        const textarea = screen.getByPlaceholderText("Write your reply...");

        await user.type(textarea, "This is my new reply");

        await user.click(screen.getByRole("button", {
            name: "REPLY"
        }));

        expect(
            screen.getByText("This is my new reply")
        ).toBeInTheDocument();
    });

    it("Should increase a comment's score when upvoted", async () => {
        const user = userEvent.setup();

        render(<App />);

        const firstComment = data.comments[0];

        const score = screen.getByText(String(firstComment.score));

        const commentContainer = score.closest(".container");

        const upvoteButton = within(commentContainer).getByRole("button", {
            name: "+"
        });

        await user.click(upvoteButton);

        expect(
            within(commentContainer).getByText(String(firstComment.score + 1))
        ).toBeInTheDocument();
    });

    it("Should decrease a comment's score when downvoted", async () => {
        const user = userEvent.setup();

        render(<App />);

        const firstComment = data.comments[0];

        const score = screen.getByText(String(firstComment.score));

        const commentContainer = score.closest(".container");

        const downvoteButton = within(commentContainer).getByRole("button", {
            name: "-"
        });

        await user.click(downvoteButton);

        expect(
            within(commentContainer).getByText(String(firstComment.score - 1))
        ).toBeInTheDocument();
    });

    it("Should increase a reply's score when upvoted", async () => {
        const user = userEvent.setup();

        render(<App />);

        const firstComment = data.comments.find(
            (comment) => comment.replies.length > 0
        );

        const firstReply = firstComment.replies[0];

        const replyContainer = document.querySelector(
            `.reply-item`
        );

        const reply = within(replyContainer);

        const upvoteButton = reply.getByRole("button", {
            name: "+"
        });

        await user.click(upvoteButton);

        expect(
            reply.getByText(String(firstReply.score + 1))
        ).toBeInTheDocument();
    });

    it("Should decrease a reply's score when downvoted", async () => {
        const user = userEvent.setup();

        render(<App />);

        const firstComment = data.comments.find(
            (comment) => comment.replies.length > 0
        );

        const firstReply = firstComment.replies[0];

        const replyContainer = document.querySelector(".reply-item");

        const reply = within(replyContainer);

        const downvoteButton = reply.getByRole("button", {
            name: "-"
        });

        await user.click(downvoteButton);

        expect(
            reply.getByText(String(firstReply.score - 1))
        ).toBeInTheDocument();
    });

    it("Should edit an existing reply", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Find a reply belonging to the current user.
        const parentComment = data.comments.find((comment) =>
            comment.replies.some(
                (reply) =>
                    reply.user.username === data.currentUser.username
            )
        );

        expect(parentComment).toBeDefined();

        const ownReply = parentComment.replies.find(
            (reply) =>
                reply.user.username === data.currentUser.username
        );

        // Locate the reply container.
        const replyText = screen.getByText((content) =>
            content.includes(ownReply.content)
        );

        const replyContainer = replyText.closest(".reply-item");

        // Click EDIT.
        await user.click(
            within(replyContainer).getByRole("button", {
                name: /EDIT/i
            })
        );

        // Find and update the textarea.
        const textarea = within(replyContainer).getByDisplayValue(
            ownReply.content
        );

        await user.clear(textarea);
        await user.type(textarea, "This is my updated reply");

        // Save.
        await user.click(
            within(replyContainer).getByRole("button", {
                name: /SAVE/i
            })
        );

        // Verify the updated reply.
        expect(
            within(replyContainer).getByText("This is my updated reply")
        ).toBeInTheDocument();
    });

    it("Should delete a comment after confirmation", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Create a comment owned by the current user.
        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "Comment to delete");

        await user.click(
            screen.getByRole("button", { name: "SEND" })
        );

        // Find the newly created comment.
        const commentContainer = screen
            .getByText("Comment to delete")
            .closest(".container");

        // Request deletion.
        await user.click(
            within(commentContainer).getByRole("button", {
                name: /DELETE/i
            })
        );

        // Verify that the confirmation modal appears.
        expect(
            screen.getByText(
                "Are you sure you want to delete this comment? This action cannot be undone."
            )
        ).toBeInTheDocument();

        // Confirm deletion.
        await user.click(
            screen.getByRole("button", {
                name: /YES, DELETE/i
            })
        );

        // Verify that the comment has disappeared.
        expect(
            screen.queryByText("Comment to delete")
        ).not.toBeInTheDocument();
    });

    it("Should cancel comment deletion", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Create a comment owned by the current user.
        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "Comment to keep");

        await user.click(
            screen.getByRole("button", { name: "SEND" })
        );

        // Locate the newly created comment.
        const commentContainer = screen
            .getByText("Comment to keep")
            .closest(".container");

        // Request deletion.
        await user.click(
            within(commentContainer).getByRole("button", {
                name: /DELETE/i
            })
        );

        // Cancel deletion.
        await user.click(
            screen.getByRole("button", {
                name: /NO, CANCEL/i
            })
        );

        // The comment should still exist.
        expect(
            screen.getByText("Comment to keep")
        ).toBeInTheDocument();

        // The confirmation modal should be closed.
        expect(
            screen.queryByText(
                "Are you sure you want to delete this comment? This action cannot be undone."
            )
        ).not.toBeInTheDocument();
    });

    it("Should delete a reply after confirmation", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Find a parent comment containing a reply owned by the current user.
        const parentComment = data.comments.find((comment) =>
            comment.replies.some(
                (reply) =>
                    reply.user.username === data.currentUser.username
            )
        );

        expect(parentComment).toBeDefined();

        const ownReply = parentComment.replies.find(
            (reply) =>
                reply.user.username === data.currentUser.username
        );

        // Locate the reply in the rendered application.
        const replyText = screen.getByText((content) =>
            content.includes(ownReply.content)
        );

        const replyContainer = replyText.closest(".reply-item");

        // Request deletion.
        await user.click(
            within(replyContainer).getByRole("button", {
                name: /DELETE/i
            })
        );

        // Confirm deletion.
        await user.click(
            screen.getByRole("button", {
                name: /YES, DELETE/i
            })
        );

        // Verify that the reply has disappeared.
        expect(
            screen.queryByText((content) =>
                content.includes(ownReply.content)
            )
        ).not.toBeInTheDocument();
    });

    it("Should save comments to localStorage", async () => {
        const user = userEvent.setup();

        render(<App />);

        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "This comment should be saved");

        await user.click(
            screen.getByRole("button", { name: "SEND" })
        );

        const savedComments = JSON.parse(
            localStorage.getItem("comments")
        );

        expect(savedComments).not.toBeNull();

        expect(
            savedComments.some(
                (comment) => comment.content === "This comment should be saved"
            )
        ).toBe(true);
    });


    it("Should restore comments from localStorage", () => {
        const savedComments = [
            {
                id: 100,
                content: "This is a saved comment",
                createdAt: "just now",
                score: 5,
                user: {
                    username: "juliusomo",
                    image: {
                        png: "/images/avatars/image-juliusomo.png"
                    }
                },
                replies: []
            }
        ];

        // Save our test data in localStorage
        localStorage.setItem(
            "comments",
            JSON.stringify(savedComments)
        );

        // Render the application
        render(<App />);

        // Check whether the saved comment appears
        expect(
            screen.getByText("This is a saved comment")
        ).toBeInTheDocument();
    });

    it("Should display initial comments when localStorage is empty", () => {
        localStorage.clear();

        render(<App />);

        expect(
            screen.getByText(data.comments[0].content)
        ).toBeInTheDocument();
    });

    it("Should reset comments to initial data", async () => {
        const user = userEvent.setup();

        const customComments = [
            {
                ...data.comments[0],
                id: 999,
                content: "Custom saved comment"
            }
        ];

        localStorage.setItem(
            "comments",
            JSON.stringify(customComments)
        );

        render(<App />);

        // Confirm that the custom comment is displayed
        expect(
            screen.getByText("Custom saved comment")
        ).toBeInTheDocument();

        // Click the Reset button
        await user.click(
            screen.getByRole("button", { name: /reset/i })
        );

        // Confirm that the custom comment is removed
        expect(
            screen.queryByText("Custom saved comment")
        ).not.toBeInTheDocument();

        // Confirm that the original comment is restored
        expect(
            screen.getByText((content) =>
                content.includes(data.comments[0].content)
            )
        ).toBeInTheDocument();
    });

    it("Should prevent submitting an empty comment", async () => {
        const user = userEvent.setup();

        render(<App />);

        const textarea = screen.getByPlaceholderText("Add a comment");
        const sendButton = screen.getByRole("button", { name: "SEND" });

        await user.type(textarea, "     ");
        await user.click(sendButton);

        const savedComments = JSON.parse(
            localStorage.getItem("comments")
        );

        expect(savedComments).toHaveLength(data.comments.length);
    });

    it("Should prevent submitting an empty reply", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Find the first comment
        const firstComment = screen.getByText(
            (content) => content.includes(data.comments[0].content)
        ).closest(".container");

        // Count the existing replies
        const initialReplies = firstComment.querySelectorAll(".reply-item").length;

        // Open the reply form
        await user.click(
            within(firstComment).getByRole("button", { name: /reply/i })
        );

        // Find the reply textarea
        const textarea = screen.getByPlaceholderText("Write your reply...");

        // Enter spaces only
        await user.type(textarea, "     ");

        // Submit the reply
        await user.click(
            within(firstComment).getByRole("button", { name: /^reply$/i })
        );

        // Confirm no new reply was added
        const updatedReplies = firstComment.querySelectorAll(".reply-item").length;

        expect(updatedReplies).toBe(initialReplies);
    });

    it("Should prevent saving an empty edit", async () => {
        const user = userEvent.setup();

        render(<App />);

        // Find a comment containing a reply belonging to the current user
        const parentComment = data.comments.find((comment) =>
            comment.replies.some(
                (reply) => reply.user.username === data.currentUser.username
            )
        );

        // Find the current user's reply
        const ownReply = parentComment.replies.find(
            (reply) => reply.user.username === data.currentUser.username
        );

        // Find the reply in the rendered application
        const replyText = screen.getByText((content) =>
            content.includes(ownReply.content)
        );

        const replyContainer = replyText.closest(".reply-item");

        // Click the EDIT button
        await user.click(
            within(replyContainer).getByRole("button", {
                name: /EDIT/i
            })
        );

        // Find the textarea containing the original reply
        const textarea = within(replyContainer).getByDisplayValue(
            ownReply.content
        );

        // Clear the original content
        await user.clear(textarea);

        // Enter whitespace only
        await user.type(textarea, "   ");

        // Click SAVE
        await user.click(
            within(replyContainer).getByRole("button", {
                name: /SAVE/i
            })
        );

        // The edit form should remain open
        expect(
            within(replyContainer).getByRole("button", {
                name: /SAVE/i
            })
        ).toBeInTheDocument();

        // The textarea should still contain whitespace
        expect(textarea).toHaveValue("   ");
    });

    it("Should edit an existing comment", async () => {
    const user = userEvent.setup();

    render(<App />);

    // Create a new comment
    const commentTextarea = screen.getByPlaceholderText("Add a comment");

    await user.type(commentTextarea, "My original comment");

    await user.click(
        screen.getByRole("button", { name: "SEND" })
    );

    // Find the newly created comment
    const commentContainer = screen
        .getByText("My original comment")
        .closest(".container");

    // Click EDIT
    await user.click(
        within(commentContainer).getByRole("button", { name: /EDIT/i })
    );

    // Find the edit textarea
    const editTextarea = within(commentContainer).getByDisplayValue(
        "My original comment"
    );

    // Change the comment
    await user.clear(editTextarea);

    await user.type(editTextarea, "My updated comment");

    // Save the changes
    await user.click(
        within(commentContainer).getByRole("button", { name: /SAVE/i })
    );

    // Confirm the updated comment appears
    expect(
        within(commentContainer).getByText("My updated comment")
    ).toBeInTheDocument();

    // Confirm the original comment is gone
    expect(
        screen.queryByText("My original comment")
    ).not.toBeInTheDocument();
});

it("Should save edited comments to localStorage", async () => {
    const user = userEvent.setup();

    render(<App />);

    // Create a new comment
    const commentTextarea = screen.getByPlaceholderText("Add a comment");

    await user.type(commentTextarea, "Original comment");

    await user.click(
        screen.getByRole("button", { name: "SEND" })
    );

    // Find the newly created comment
    const commentContainer = screen
        .getByText("Original comment")
        .closest(".container");

    // Open the edit form
    await user.click(
        within(commentContainer).getByRole("button", { name: /EDIT/i })
    );

    // Update the comment
    const editTextarea = within(commentContainer).getByDisplayValue(
        "Original comment"
    );

    await user.clear(editTextarea);
    await user.type(editTextarea, "Updated comment");

    // Save the changes
    await user.click(
        within(commentContainer).getByRole("button", { name: /SAVE/i })
    );

    // Read comments from localStorage
    const savedComments = JSON.parse(
        localStorage.getItem("comments")
    );

    // Find the updated comment
    const updatedComment = savedComments.find(
        (comment) => comment.content === "Updated comment"
    );

    // Confirm that the updated comment was saved
    expect(updatedComment).toBeDefined();
});

it("Should remove deleted comments from localStorage", async () => {
    const user = userEvent.setup();

    render(<App />);

    // Create a new comment
    const textarea = screen.getByPlaceholderText("Add a comment");

    await user.type(textarea, "Comment to remove");

    await user.click(
        screen.getByRole("button", { name: "SEND" })
    );

    // Find the newly created comment
    const commentContainer = screen
        .getByText("Comment to remove")
        .closest(".container");

    // Open the delete confirmation modal
    await user.click(
        within(commentContainer).getByRole("button", {
            name: /DELETE/i
        })
    );

    // Confirm deletion
    await user.click(
        screen.getByRole("button", {
            name: /YES, DELETE/i
        })
    );

    // Read the updated comments from localStorage
    const savedComments = JSON.parse(
        localStorage.getItem("comments")
    );

    // Confirm the deleted comment is no longer stored
    expect(
        savedComments.some(
            (comment) => comment.content === "Comment to remove"
        )
    ).toBe(false);
});

it("Should remove deleted replies from localStorage", async () => {
    const user = userEvent.setup();

    render(<App />);

    // Find a reply belonging to the current user
    const parentComment = data.comments.find((comment) =>
        comment.replies.some(
            (reply) => reply.user.username === data.currentUser.username
        )
    );

    const ownReply = parentComment.replies.find(
        (reply) => reply.user.username === data.currentUser.username
    );

    // Find the reply in the application
    const replyText = screen.getByText((content) =>
        content.includes(ownReply.content)
    );

    const replyContainer = replyText.closest(".reply-item");

    // Open the delete confirmation modal
    await user.click(
        within(replyContainer).getByRole("button", {
            name: /DELETE/i
        })
    );

    // Confirm deletion
    await user.click(
        screen.getByRole("button", {
            name: /YES, DELETE/i
        })
    );

    // Read updated comments from localStorage
    const savedComments = JSON.parse(
        localStorage.getItem("comments")
    );

    // Find the parent comment in saved data
    const savedParentComment = savedComments.find(
        (comment) => comment.id === parentComment.id
    );

    // Confirm the deleted reply is no longer stored
    expect(
        savedParentComment.replies.some(
            (reply) => reply.id === ownReply.id
        )
    ).toBe(false);
});

it("Should update localStorage when comments are reset", async () => {
    const user = userEvent.setup();

    // Prepare custom saved comments
    const customComments = [
        {
            ...data.comments[0],
            id: 999,
            content: "Custom saved comment"
        }
    ];

    localStorage.setItem(
        "comments",
        JSON.stringify(customComments)
    );

    render(<App />);

    // Confirm custom comment is displayed
    expect(
        screen.getByText("Custom saved comment")
    ).toBeInTheDocument();

    // Click Reset
    await user.click(
        screen.getByRole("button", { name: /reset/i })
    );

    // Read updated localStorage
    const savedComments = JSON.parse(
        localStorage.getItem("comments")
    );

    // Confirm custom comment is no longer stored
    expect(
        savedComments.some(
            (comment) => comment.content === "Custom saved comment"
        )
    ).toBe(false);

    // Confirm original comments are stored
    expect(savedComments).toEqual(data.comments);
});
});