import { render, screen } from "@testing-library/react";
import ReplyForm from "./ReplyForm";
import userEvent from "@testing-library/user-event";

describe("ReplyForm component", () => {

    it("Should display the reply textarea", () => {
        render(
            <ReplyForm
                addReply={() => {}}
                onCancel={() => {}}
            />
        );

        expect(
            screen.getByPlaceholderText("Write your reply...")
        ).toBeInTheDocument();
    });

    it("Should allow users to type a reply", async () => {
    const user = userEvent.setup();

    render(
        <ReplyForm
            addReply={() => {}}
            onCancel={() => {}}
        />
    );

    const textarea = screen.getByPlaceholderText("Write your reply...");

    await user.type(textarea, "This is my first reply");

    expect(textarea).toHaveValue("This is my first reply");
});

it("Should call addReply with the reply content when submitted", async () => {
    const user = userEvent.setup();
    const addReply = vi.fn();

    render(
        <ReplyForm
            addReply={addReply}
            onCancel={() => {}}
        />
    );

    const textarea = screen.getByPlaceholderText("Write your reply...");

    await user.type(textarea, "This is my first reply");

    await user.click(screen.getByRole("button", { name: /REPLY/i }));

    expect(addReply).toHaveBeenCalledTimes(1);
    expect(addReply).toHaveBeenCalledWith("This is my first reply");
});

it("Should not call addReply when the reply is empty", async () => {
    const user = userEvent.setup();
    const addReply = vi.fn();

    render(
        <ReplyForm
            addReply={addReply}
            onCancel={() => {}}
        />
    );

    await user.click(screen.getByRole("button", { name: /REPLY/i }));

    expect(addReply).not.toHaveBeenCalled();
});

it("Should call onCancel when CANCEL is clicked", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(
        <ReplyForm
            addReply={() => {}}
            onCancel={onCancel}
        />
    );

    await user.click(screen.getByRole("button", { name: /CANCEL/i }));

    expect(onCancel).toHaveBeenCalledTimes(1);
});
});