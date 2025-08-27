{-# LANGUAGE DataKinds #-}
{-# LANGUAGE TypeOperators #-}
{-# LANGUAGE OverloadedStrings #-}

module LibSimple where

import Servant
import Servant.Server
import Servant.HTML.Lucid
import Network.Wai
import Network.Wai.Handler.Warp
import Network.Wai.Middleware.Cors
import Network.Wai.Application.Static
import Lucid
import Data.Aeson
import Data.Text

data Message = Message { message :: Text } deriving (Show)

instance ToJSON Message where
  toJSON (Message msg) = object ["message" .= msg]

type SimpleAPI = "api" :> "hello" :> Get '[JSON] Message
            :<|> Raw

homePage :: Html ()
homePage = html_ $ do
  head_ $ title_ "React + Haskell App"
  body_ $ do
    h1_ "Hello from Haskell"
    p_ "React app files are served from /static"

simpleServer :: Server SimpleAPI
simpleServer = return (Message "Hello from Haskell")
          :<|> serveDirectoryWith (defaultWebAppSettings "static")

simpleAPI :: Proxy SimpleAPI
simpleAPI = Proxy

simpleApp :: Application
simpleApp = cors (const $ Just simpleCorsResourcePolicy) $ serve simpleAPI simpleServer

runSimpleApp :: IO ()
runSimpleApp = do
  putStrLn "Server running on http://localhost:8080"
  putStrLn "React app available at http://localhost:8080/"
  run 8080 simpleApp