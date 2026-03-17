import { useId } from "react";

export const UseID = () =>{
    const usernameId = useId();
    const emailId = useId();
    const passwordId = useId();
    const id = useId();
    return(
        <>
            <form>
                <div>
                    <label htmlFor={usernameId}>Username: </label>
                    <input type="text" id={usernameId} />
                </div>
                <div>
                    <label htmlFor={emailId}>Email: </label>
                    <input type="email" id={emailId} />
                </div>
                <div>
                    <label htmlFor={passwordId}>Password: </label>
                    <input type="password" id={passwordId} />
                </div>
                <button>Submit</button>
            </form>

            <form>
                <div>
                    <label htmlFor={id + "usernameId"}>Username: </label>
                    <input type="text" id={id + "usernameId"} />
                </div>
                <div>
                    <label htmlFor={id + "emailId"}>Email: </label>
                    <input type="email" id={id + "emailId"} />
                </div>
                <div>
                    <label htmlFor={id + "passwordId"}>Password: </label>
                    <input type="password" id={id + "passwordId"} />
                </div>
                <button>Submit</button>
            </form>
        </>
    );
};