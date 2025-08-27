{-# LANGUAGE DataKinds #-}
{-# LANGUAGE TypeOperators #-}
{-# LANGUAGE OverloadedStrings #-}

module Lib
    ( runApp
    ) where

import Servant
import Servant.Server
import Servant.HTML.Lucid
import Network.Wai
import Network.Wai.Handler.Warp
import Network.Wai.Middleware.Cors
import Lucid
import Data.Aeson
import Data.Text

data Message = Message { message :: Text } deriving (Show)

instance ToJSON Message where
  toJSON (Message msg) = object ["message" .= msg]

type API = Get '[HTML] (Html ())
      :<|> "api" :> "hello" :> Get '[JSON] Message

homePage :: Html ()
homePage = html_ $ do
  head_ $ do
    title_ "Haskell + TypeScript Web App"
    meta_ [charset_ "utf-8"]
    meta_ [name_ "viewport", content_ "width=device-width, initial-scale=1"]
  body_ $ do
    div_ [id_ "app"] $ do
      h1_ "Welcome to the Web App!"
      p_ "Backend: Haskell with Servant and Lucid"
      p_ "Frontend: TypeScript with Evergreen UI"
      div_ [id_ "frontend-root"] ""
    script_ [src_ "http://localhost:3000/bundle.js"] ("" :: Html ())

server :: Server API
server = return homePage
    :<|> return (Message "Hello from Haskell with Servant!")

api :: Proxy API
api = Proxy

app :: Application
app = cors (const $ Just simpleCorsResourcePolicy
    { corsRequestHeaders = ["Content-Type"]
    , corsMethods = ["GET", "POST", "OPTIONS"]
    }) $ serve api server

runApp :: IO ()
runApp = run 8080 app
