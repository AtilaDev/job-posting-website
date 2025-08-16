import { SessionProvider as Provider } from "next-auth/react";
import { PropsWithChildren } from "react";

type Props = PropsWithChildren & {
  session: any;
};

export default function SessionProvider({ children, session }: Props) {
  return <Provider session={session}>{children}</Provider>;
}
