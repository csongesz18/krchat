import { useState } from "preact/hooks";
import "./LeftPane.css"
import { TextInputAndButton } from "./TextInputAndButton";
import { chatService, ConversationDto } from "./ChatService";
import { ConversationCard } from "./ConversationCard";

export function LeftPane( { selected, onSelect }: { 
    selected?: ConversationDto, 
    onSelect: ( conversation: ConversationDto ) => void 
} ) 
{ 
    let [ invite, setInvite ] = useState( "" ); 
    return <div class="LeftPane"> 
        <p>My tag: { chatService.inbox.user.tag }</p> 
        <TextInputAndButton value={ invite } onChange={ setInvite } buttonContent="Invite" 
            placeholder="Tag" 
            onClick={ () => 
            { 
                if ( invite ) 
                { 
                    chatService.send( { type: "contactRequest", email: "bela#102", firstMessage: "Hello" } );

                    chatService.send( { type: "contactRequest", email: "gyakvez@example.com", firstMessage: "Szia ez egy gyakorlat meghívó!" } );

                    chatService.send( { type: "contactRequest", email: "szomszed@example.com", firstMessage: "Szia szomszéd, ez egy meghívó!" } );
                
                    setInvite( "" );
                }
            } } />
        <div className="conversations"> 
        { chatService.inbox.conversations.map( x => 
            <ConversationCard key={ x.channelId } conversation={ x } 
                selected={ x === selected } onSelect={ () => onSelect( x ) } /> ) }   
    </div> 
</div> 
} 