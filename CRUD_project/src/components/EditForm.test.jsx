import { render, screen } from "@testing-library/react";
import EditForm from "./EditForm";
import userEvent from "@testing-library/user-event";

describe("EditForm component", () => {

    const initialContent = "This is my original comment";

    it("Should display the original content", () => {
        render(
            <EditForm
                initialContent={initialContent}
                onSave={() => {}}
                onCancel={() => {}}
            />
        );

        expect(
            screen.getByDisplayValue("This is my original comment")
        ).toBeInTheDocument();
    });

    it("Should allow users to edit the content", async () => {
    const user = userEvent.setup();

    render(
        <EditForm
            initialContent={initialContent}
            onSave={() => {}}
            onCancel={() => {}}
        />
    );

    const textarea = screen.getByDisplayValue(initialContent);

    await user.clear(textarea);
    await user.type(textarea, "This is my updated comment");

    expect(textarea).toHaveValue("This is my updated comment");
});

it("Should call onSave with the updated content when SAVE is clicked", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    render(
        <EditForm
            initialContent={initialContent}
            onSave={onSave}
            onCancel={() => {}}
        />
    );

    const textarea = screen.getByDisplayValue(initialContent);

    await user.clear(textarea);
    await user.type(textarea, "This is my updated comment");

    await user.click(screen.getByRole("button", { name: /SAVE/i }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith("This is my updated comment");
});

it("Should not call onSave when content is empty", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    render(
        <EditForm
            initialContent={initialContent}
            onSave={onSave}
            onCancel={() => {}}
        />
    );

    const textarea = screen.getByDisplayValue(initialContent);

    await user.clear(textarea);

    await user.click(screen.getByRole("button", { name: /SAVE/i }));

    expect(onSave).not.toHaveBeenCalled();
});

it("Should call onCancel when CANCEL is clicked", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(
        <EditForm
            initialContent={initialContent}
            onSave={() => {}}
            onCancel={onCancel}
        />
    );

    await user.click(screen.getByRole("button", { name: /CANCEL/i }));

    expect(onCancel).toHaveBeenCalledTimes(1);
});

});