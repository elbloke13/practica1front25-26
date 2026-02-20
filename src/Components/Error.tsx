
type ErrorProps = {
    text:string | undefined;
}

export function Error(args: ErrorProps){
    const error = args.text;
    return(
        <div>
            <strong>{error}</strong>
        </div>
    )

}