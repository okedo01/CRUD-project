import { render, screen } from "@testing-library/react";
import CommentForm from "./CommentForm";
import userEvent from "@testing-library/user-event";

describe("CommentForm component", () => {
    it("Should display the textarea", () => {
        const currentUser = {
            username: "juliusomo",
            image: {
                png: "/images/avatar.png",
            },
        };
        render(
            <CommentForm
                currentUser={currentUser}
                addComment={() => { }}
            />
        );

        expect(
            screen.getByPlaceholderText("Add a comment")
        ).toBeInTheDocument();
    });

    it("Should allow the user to type a comment", async () => {
        const user = userEvent.setup();

        const currentUser = {
            username: "juliusomo",
            image: {
                png: "/images/avatar.png",
            },
        };

        render(
            <CommentForm
                currentUser={currentUser}
                addComment={() => { }}
            />
        );

        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "This is my first comment");

        expect(textarea).toHaveValue("This is my first comment");
    });

    it("Should call addComment when the form is submitted", async () => {
        const user = userEvent.setup();
        const addComment = vi.fn();

        const currentUser = {
            username: "juliusomo",
            image: {
                png: "/images/avatar.png",
            },
        };

        render(
            <CommentForm
                currentUser={currentUser}
                addComment={addComment}
            />
        );

        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "This is my new comment");

        await user.click(screen.getByRole("button", { name: "SEND" }));

        expect(addComment).toHaveBeenCalledTimes(1);
        expect(addComment).toHaveBeenCalledWith("This is my new comment");
    });

    it("Should not submit an empty comment", async () => {
        const user = userEvent.setup();
        const addComment = vi.fn();

        const currentUser = {
            username: "juliusomo",
            image: {
                png: "/images/avatar.png",
            },
        };

        render(
            <CommentForm
                currentUser={currentUser}
                addComment={addComment}
            />
        );

        const textarea = screen.getByPlaceholderText("Add a comment");

        await user.type(textarea, "   ");

        await user.click(screen.getByRole("button", { name: "SEND" }));

        expect(addComment).not.toHaveBeenCalled();
    });
})