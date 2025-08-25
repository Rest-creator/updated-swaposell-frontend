import React, { useState } from 'react';
import { X, Heart, Send, MoreHorizontal } from 'lucide-react';
import type { Comment, User } from '../data/dummyData';

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productTitle: string;
  comments: Comment[];
  onAddComment: (content: string) => void;
  onLikeComment: (commentId: string) => void;
  currentUser: User;
}

export const CommentsModal: React.FC<CommentsModalProps> = ({
  isOpen,
  onClose,
  productId,
  productTitle,
  comments,
  onAddComment,
  onLikeComment,
  currentUser,
}) => {
  const [newComment, setNewComment] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-800">Comments</h2>
          <button
            onClick={onClose}
            className="p-1 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 bg-neutral-50 border-b border-neutral-200">
          <p className="text-sm font-medium text-neutral-800 line-clamp-1">
            {productTitle}
          </p>
          <p className="text-xs text-neutral-500">
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </p>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-neutral-800 text-sm">
                      {comment.user.name}
                    </span>
                    {comment.user.isVerified && (
                      <div className="w-3 h-3 bg-brand-primary rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                    <span className="text-xs text-neutral-500">
                      {formatTimeAgo(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-700 mb-2">
                    {comment.content}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onLikeComment(comment.id)}
                      className={`flex items-center gap-1 text-xs ${
                        comment.isLiked ? 'text-like' : 'text-neutral-500 hover:text-neutral-700'
                      }`}
                    >
                      <Heart className={`w-3 h-3 ${comment.isLiked ? 'fill-current' : ''}`} />
                      {comment.likes > 0 && comment.likes}
                    </button>
                    <button className="text-xs text-neutral-500 hover:text-neutral-700">
                      Reply
                    </button>
                  </div>
                </div>
                <button className="p-1 text-neutral-400 hover:text-neutral-600">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-neutral-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Heart className="w-5 h-5 text-neutral-400" />
              </div>
              <p className="text-neutral-600 text-sm">No comments yet</p>
              <p className="text-neutral-500 text-xs">Be the first to comment!</p>
            </div>
          )}
        </div>

        {/* Comment Input */}
        <div className="p-4 border-t border-neutral-200">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-sm"
              />
              <button
                type="submit"
                disabled={!newComment.trim()}
                className="px-3 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};