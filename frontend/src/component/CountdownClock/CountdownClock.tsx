import {useCountdown} from "../../hooks/useCountdown";
import { formatDuration } from "../../utils/time";

type CountdownClockProps={
    seconds:number;
    loop?:boolean;
    className?:string;
}
export function CountdownClock({seconds,loop=false,className}:CountdownClockProps){
    const secondsLeft=useCountdown(seconds,{loop});
    return(
        <span role="timer" className={className}>
            {formatDuration(secondsLeft)}
        </span>
    )
}