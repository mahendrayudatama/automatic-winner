import {
    Body,
    Button,
    Container,
    Head,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface ExpenseTrackerVerificationPasswordEmailProps {
    userFirstname?: string;
    resetPasswordLink?: string;
}

const imageUrl = process.env.EXPENSE_TRACKER_URL
    ? `${process.env.EXPENSE_TRACKER_URL}`
    : "";

export const ExpenseTrackerVerificationPasswordEmail = ({
    userFirstname,
    resetPasswordLink,
}: ExpenseTrackerVerificationPasswordEmailProps) => {
    return (
        <Html>
            <Head />
            <Preview>Expense Tracker Verification</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Img
                        src={`${imageUrl}`}
                        width="40"
                        height="33"
                        alt="Expense Tracker"
                    />
                    <Section>
                        <Text style={text}>Hi {userFirstname},</Text>
                        <Text style={text}>
                            Someone recently register to expense tracker using this email. If this was you, you can verify your account here:
                        </Text>
                        <div className="flex flex-col w-full items-center justify-center">
                            <Button style={button} href={resetPasswordLink} className="self-center">
                                Verify Account
                            </Button>
                        </div>
                        <Text style={text}>
                            If you  didn&apos;t
                            request this, just ignore and delete this message.
                        </Text>
                        <Text style={text}>
                            To keep your account secure, please don&apos;t forward this email
                            to anyone.
                        </Text>
                        <Text style={text}>Hope you have wonderfull day!😊😊😊</Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

ExpenseTrackerVerificationPasswordEmail.PreviewProps = {
    userFirstname: "Alan",
    resetPasswordLink: "https://dropbox.com",
} as ExpenseTrackerVerificationPasswordEmailProps;

export default ExpenseTrackerVerificationPasswordEmail;

const main = {
    backgroundColor: "#f6f9fc",
    padding: "10px 0",
};

const container = {
    backgroundColor: "#ffffff",
    border: "1px solid #f0f0f0",
    padding: "45px",
};

const text = {
    fontSize: "16px",
    fontFamily:
        "'Open Sans', 'HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', Helvetica, Arial, 'Lucida Grande', sans-serif",
    fontWeight: "300",
    color: "#404040",
    lineHeight: "26px",
};

const button = {
    backgroundColor: "#007ee6",
    borderRadius: "4px",
    color: "#fff",
    fontFamily: "'Open Sans', 'Helvetica Neue', Arial",
    fontSize: "15px",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "block",
    padding: "14px 7px",
};

const anchor = {
    textDecoration: "underline",
};