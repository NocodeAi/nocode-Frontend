import { constants } from "../../../../Utils/constants";

export default () => {
    const onDragStart = (event, nodeType) => {
        console.log(nodeType,"node type");
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
      };
    
    return(
        <div className='field-palette' onDragStart={(event) => onDragStart(event, 'container')} draggable>
        <constants.BiRectangle className='icon-style' /><span>Container</span>
        </div>
    );

}