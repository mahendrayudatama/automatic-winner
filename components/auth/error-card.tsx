import { Header } from "@/components/auth/header";
import { BackButton } from "@/components/auth/back-button";
import {
    Card,
    CardFooter,
    CardHeader
} from "@/components/ui/card";
import { CardWrapper } from "./card-wrapper";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";

export const ErrorCard = () => {
    return (
        <CardWrapper headerLabel=""
            headerDesc="Something went wrong! o.O"
            backButtonHref="/auth/login"
            backButtonLabel="Back to login"
        >   <div className="flex flex-col items-center justify-center">
                <ExclamationTriangleIcon className="w-7 h-7 text-destructive" />
            </div>
        </CardWrapper>
        // <div>
        //     <Card className="flex flex-col items-center justify-center">
        //         <CardHeader>
        //             <Header label="Something went wrong! o.O" desc="" />
        //         </CardHeader>
        //         <CardFooter>
        //             <BackButton label="Back to login"
        //                 href="/auth/login" />
        //         </CardFooter>
        //     </Card>
        // </div>
    );
}
