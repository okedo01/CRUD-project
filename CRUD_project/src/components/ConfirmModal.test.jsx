import { render, screen } from "@testing-library/react";
import ConfirmModal from "./ConfirmModal";
import userEvent from "@testing-library/user-event";

describe("ConfirmModal component", () => {

    const message = "Are you sure you want to delete this comment?";

    it("Should display the confirmation message", () => {
        render(
            <ConfirmModal
                message={message}
                onConfirm={() => {}}
                onCancel={() => {}}
            />
        );

        expect(screen.getByText(message)).toBeInTheDocument();
    });

    it("Should call onConfirm when YES, DELETE is clicked", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
        <ConfirmModal
            message={message}
            onConfirm={onConfirm}
            onCancel={() => {}}
        />
    );

    await user.click(
        screen.getByRole("button", { name: /YES, DELETE/i })
    );

    expect(onConfirm).toHaveBeenCalledTimes(1);
});

it("Should call onCancel when NO, CANCEL is clicked", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(
        <ConfirmModal
            message={message}
            onConfirm={() => {}}
            onCancel={onCancel}
        />
    );

    await user.click(
        screen.getByRole("button", { name: /NO, CANCEL/i })
    );

    expect(onCancel).toHaveBeenCalledTimes(1);
});

});