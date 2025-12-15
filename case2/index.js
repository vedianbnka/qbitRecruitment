"use strict";
const comments = [
    {
        commentId: 1,
        commentContent: "Hai",
        replies: [
            {
                commentId: 11,
                commentContent: "Hai juga",
                replies: [
                    {
                        commentId: 111,
                        commentContent: "Haai juga hai jugaa",
                    },
                    {
                        commentId: 112,
                        commentContent: "Haai juga hai jugaa",
                    },
                ],
            },
            {
                commentId: 12,
                commentContent: "Hai juga",
                replies: [
                    {
                        commentId: 121,
                        commentContent: "Haai juga hai jugaa",
                    },
                ],
            },
        ],
    },
    {
        commentId: 2,
        commentContent: "Halooo",
    },
];
const countAllComments = (data) => {
    let count = 0;
    const counting = (comments) => {
        comments.forEach((comment) => {
            count++;
            if (comment.replies && comment.replies.length > 0) {
                counting(comment.replies);
            }
        });
    };
    counting(data);
    return count;
};
console.log("Total komentar beserta balasannya adalah:");
console.log(countAllComments(comments));
