import { ComponentDefinition } from "grapesjs";

export const radioComponent = [
    {
        type: 'label',
        components: 'Gender',
    },
    {
        type: 'radio',
        attributes: {
            value: 'M',
            name: 'gender',
        },
    },
    {
        type: 'label',
        components: 'M',
    },
    {
        type: 'radio',
        attributes: {
            value: 'F',
            name: 'gender',
        },
    },
    {
        type: 'label',
        components: 'F',
    },
] as ComponentDefinition[];