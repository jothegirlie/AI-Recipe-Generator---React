
import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe(props){

    return(
  props.show &&  (
 <div className="result"> <ReactMarkdown>
          {props.recipe}
        </ReactMarkdown> </div>)
 )

}