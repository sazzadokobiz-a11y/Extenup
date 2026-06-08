import mongoose from "mongoose";

const uiSchema = new mongoose.Schema(
    {
        banner: {
            logo: {
                type: String,
                required: true,
            },
            title: {
                type: String,
                required: true,
            },
            bannerImage: {
                type: String,
                required: true,
            }
        },
        productsCaption: {
            title: {
                type: String,
                required: true,
            }
        },
        chart: {
            subTitle: {
                type: String,
                required: true,
            },
            title: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
            },
            tableTitle: {
                type: String,
                required: true,
            },
            tableSubTitle: {
                type: String,
                required: true,
            },
            chartTable: {
                tableTitle: [
                    {
                        type: String,
                        required: true,
                    }
                ],
                tableProperties: [
                    [
                        {
                            type: String,
                            required: true,
                        }
                    ]
                ]
            },
            chartMeta: {
                title: {
                    type: String,
                    required: true
                },
                cards: [
                    {
                        logo: {
                            type: String,
                            required: true,
                        },
                        title: {
                            type: String,
                            required: true,
                        },
                        description: {
                            type: String,
                            required: true,
                        }
                    }
                ]
            }
        },
        specialty: {
            title: {
                type: String,
                required: true,
            },
            subTitle: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
            },
            cards: [
                {
                    image:{
                        type: String,
                        required: true,
                    },
                    title: {
                        type: String,
                        required: true,
                    },
                    description: {
                        type: String,
                        required: true,
                    }
                }
            ]
        },
        footer: {
            shortDescription: {
                type: String,
                required: true,
            },
            contactInfo: {
                number: {
                    type: String,
                    required: true,
                },
                email: {
                    type: String,
                    required: true
                },
                website: {
                    type: String,
                    required: true,
                }
            },
            location: {
                type: String,
                required: true,
            },
            copyright: {
                type: String,
                required: true,
            }
        }
    },
    { timestamps: true }
);


export const Ui = mongoose.model("ui", uiSchema)