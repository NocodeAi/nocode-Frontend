import { constants } from "../../../../Utils/constants";
import './style.css';

export default () => {
    const onDragStart = (event, nodeType) => {
        console.log(nodeType,"node type");
        event.dataTransfer.setData('field', nodeType);
        event.dataTransfer.effectAllowed = 'move';
      };

    return(
        <div className='field-palette' onDragStart={(event) => onDragStart(event, 'conditionNode')} draggable>
          <constants.BsDiamond className='icon-style' /><span>Condition</span>
        </div>
    );

}