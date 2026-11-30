const { test, describe } = require('node:test')
const assert = require('node:assert/strict')
const listHelper = require('../utils/list_helper')

const blogs = [
  { title: 'Go To Statement Considered Harmful', author: 'Edsger W. Dijkstra', likes: 5 },
  { title: 'Canonicalization', author: 'Edsger W. Dijkstra', likes: 7 },
  { title: 'On the Criteria To Be Used', author: 'Edsger W. Dijkstra', likes: 3 },
  { title: 'React patterns', author: 'Robert C. Martin', likes: 10 },
  { title: 'Clean code', author: 'Robert C. Martin', likes: 2 },
  { title: 'JavaScript', author: 'Matti Luukkainen', likes: 6 },
]

describe('list helper functions', () => {
  test('dummy returns one', () => {
    assert.strictEqual(listHelper.dummy([]), 1)
  })

  describe('totalLikes', () => {
    test('returns zero for an empty list', () => {
      assert.strictEqual(listHelper.totalLikes([]), 0)
    })

    test('returns the total likes of all blogs', () => {
      assert.strictEqual(listHelper.totalLikes(blogs), 33)
    })
  })

  describe('favoriteBlog', () => {
    test('returns null for an empty list', () => {
      assert.strictEqual(listHelper.favoriteBlog([]), null)
    })

    test('returns the blog with the most likes', () => {
      assert.deepStrictEqual(listHelper.favoriteBlog(blogs), blogs[3])
    })
  })

  describe('mostBlogs', () => {
    test('returns null for an empty list', () => {
      assert.strictEqual(listHelper.mostBlogs([]), null)
    })

    test('returns the author with the most blog posts', () => {
      assert.deepStrictEqual(listHelper.mostBlogs(blogs), {
        author: 'Edsger W. Dijkstra',
        blogs: 3,
      })
    })
  })

  describe('mostLikes', () => {
    test('returns null for an empty list', () => {
      assert.strictEqual(listHelper.mostLikes([]), null)
    })

    test('returns the author with the most likes', () => {
      assert.deepStrictEqual(listHelper.mostLikes(blogs), {
        author: 'Edsger W. Dijkstra',
        likes: 15,
      })
    })
  })
})
